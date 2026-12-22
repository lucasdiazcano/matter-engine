import * as THREE from 'three';

export interface VolumeOptions {
  exposure?: number;
  extinction?: number;
  steps?: number;
  debug?: 'pigment' | 'density' | 'transmittance';
}

const vertexShader = `
varying vec3 vPosition;
varying vec3 vEye;
void main() {
  vPosition = position;
  vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

// Original bounded midpoint quadrature of Beer–Lambert transport.
// Mathematical reference: pbr-book.org/4ed/Volume_Scattering/Transmittance
const fragmentShader = `
precision highp sampler3D;
uniform sampler3D density;
uniform float extinction;
uniform float exposure;
uniform int steps;
uniform int debugMode;
varying vec3 vPosition;
varying vec3 vEye;
vec3 samplePigment(vec3 p) {
  if (any(lessThan(p, vec3(-0.5))) || any(greaterThan(p, vec3(0.5)))) return vec3(0.0);
  return max(texture(density, p + 0.5).rgb, vec3(0.0));
}
float shadow(vec3 p) {
  vec3 lightDir = normalize(vec3(-0.5, 0.85, 0.6));
  float tau = 0.0;
  for (int j = 0; j < 6; j++) {
    vec3 c = samplePigment(p + lightDir * (float(j) + 0.5) * 0.09);
    tau += dot(c, vec3(1.0)) * extinction * 0.09;
  }
  return exp(-tau);
}
void main() {
  vec3 ray = normalize(vPosition - vEye);
  vec3 safeRay = mix(vec3(-1.0), vec3(1.0), greaterThanEqual(ray, vec3(0.0))) * max(abs(ray), vec3(1e-7));
  vec3 a = (-0.5 - vEye) / safeRay;
  vec3 b = (0.5 - vEye) / safeRay;
  vec3 nearT = min(a, b), farT = max(a, b);
  float begin = max(0.0, max(nearT.x, max(nearT.y, nearT.z)));
  float end = min(farT.x, min(farT.y, farT.z));
  if (end <= begin) discard;
  float ds = (end - begin) / float(steps);
  float transmittance = 1.0;
  vec3 color = vec3(0.0);
  for (int i = 0; i < 128; i++) {
    if (i >= steps || transmittance < 0.005) break;
    vec3 p = vEye + ray * (begin + (float(i) + 0.5) * ds);
    vec3 pigment = samplePigment(p);
    float total = dot(pigment, vec3(1.0));
    if (total < 0.0001) continue;
    vec3 albedo = (pigment.r * vec3(0.85, 0.045, 0.23)
                + pigment.g * vec3(0.82, 0.91, 0.94)
                + pigment.b * vec3(0.025, 0.55, 0.72)) / total;
    if (debugMode == 1) albedo = vec3(0.8);
    float opacity = 1.0 - exp(-total * extinction * ds);
    color += transmittance * opacity * albedo * (0.18 + 1.15 * shadow(p));
    transmittance *= 1.0 - opacity;
  }
  float alpha = 1.0 - transmittance;
  if (alpha < 0.001) discard;
  if (debugMode == 2) { color = vec3(transmittance); alpha = 1.0; }
  // Straight alpha for Three's normal blending. Single output color conversion.
  gl_FragColor = vec4(color / max(alpha, 0.001) * exposure, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Owns a unit-cube ink volume; the supplied renderer always remains caller-owned. */
export class InkVolume {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(38, 1, 0.01, 100);
  readonly texture: THREE.Data3DTexture;
  readonly material: THREE.ShaderMaterial;
  private readonly geometry = new THREE.BoxGeometry(1, 1, 1);
  private readonly mesh: THREE.Mesh;
  private disposed = false;

  /** Parent this object to a host scene and let its existing loop render it.
   * Use the same WebGL renderer supplied to the constructor. No separate
   * render() call is needed in host mode, and dispose() leaves the host alone.
   */
  get object(): THREE.Object3D { return this.mesh; }

  /** Bind an RGBA grid: RGB are independently transported pigment concentrations. */
  constructor(private readonly renderer: THREE.WebGLRenderer,
    simulation: { size: number; density: Float32Array }, options: VolumeOptions = {}) {
    if (simulation.density.length !== simulation.size ** 3 * 4) throw new Error('Expected RGBA volume grid');
    this.texture = new THREE.Data3DTexture(simulation.density, simulation.size, simulation.size, simulation.size);
    this.texture.format = THREE.RGBAFormat;
    this.texture.type = THREE.FloatType;
    const filter = renderer.extensions.has('OES_texture_float_linear') ? THREE.LinearFilter : THREE.NearestFilter;
    this.texture.minFilter = filter;
    this.texture.magFilter = filter;
    this.texture.unpackAlignment = 1;
    this.texture.needsUpdate = true;
    this.material = new THREE.ShaderMaterial({ vertexShader, fragmentShader,
      uniforms: { density: { value: this.texture }, extinction: { value: 9 },
        exposure: { value: 1.2 }, steps: { value: 64 }, debugMode: { value: 0 } },
      side: THREE.BackSide, transparent: true, depthWrite: false });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.scene.add(this.mesh);
    this.camera.position.set(1.1, 0.45, 1.8);
    this.camera.lookAt(0, 0, 0);
    this.configure(options);
  }

  /** Update optics without replacing the renderer, simulation or GPU allocation. */
  configure(options: VolumeOptions): void {
    for (const key of ['exposure', 'extinction', 'steps'] as const) {
      const value = options[key];
      if (value === undefined) continue;
      if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${key} must be positive and finite`);
      this.material.uniforms[key]!.value = key === 'steps' ? Math.min(128, Math.max(12, Math.round(value))) : value;
    }
    if (options.debug !== undefined) this.material.uniforms.debugMode!.value = { pigment: 0, density: 1, transmittance: 2 }[options.debug];
  }

  /** Mark the retained density buffer for upload after simulation advancement. */
  upload(): void { this.texture.needsUpdate = true; }

  /** Set projection only; caller owns renderer size and scissor region. */
  resize(width: number, height: number): void {
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  /** Composite into the currently selected target and viewport without clearing it. */
  render(): void {
    if (this.disposed || this.mesh.parent !== this.scene) return;
    const autoClear = this.renderer.autoClear;
    try {
      this.renderer.autoClear = false;
      this.renderer.render(this.scene, this.camera);
    } finally { this.renderer.autoClear = autoClear; }
  }

  /** Release only resources allocated by this volume; safe to call repeatedly. */
  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.mesh.removeFromParent();
    this.geometry.dispose();
    this.material.dispose();
    this.texture.dispose();
  }
}
