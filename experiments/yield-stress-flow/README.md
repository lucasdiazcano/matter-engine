# Yield-stress rheology / reproducible material witness

## Question
Under the same pressure gradient and plastic/Newtonian viscosity, how does a
yield stress change a dye sheet and the throughput of fully developed pipe flow?
The baseline is Newtonian Poiseuille flow. The experimental material is Bingham
with yield stress equal to 55% of wall stress. The core should advect rigidly,
while the annular material shears. This is a prescribed steady laminar model, not
a startup, turbulent, compressible or validated real-product simulation.

## Derivation
For radius R and g = |dp/dx|/2, the axial momentum balance gives shear stress
magnitude tau = g*r. A Herschel–Bulkley material has shear rate
gamma = max((tau-yieldStress)/K,0)^(1/n). The unyielded plug radius is
rp = min(R,yieldStress/g) and the wall is no-slip. Integrate inward from R:
u(r) = (g/K)^(1/n) [(R-rp)^(1+1/n) - max(r-rp,0)^(1+1/n)] / (1+1/n).
Integration by parts gives Q = pi integral(rp..R) r^2 gamma(r) dr.
Let d=R-rp and m=1/n. Substitute r=rp+s to obtain
Q=pi*(g/K)^m*[d^(m+3)/(m+3)+2*rp*d^(m+2)/(m+2)+rp^2*d^(m+1)/(m+1)].
The stable implementation uses expm1/log1p near the wall. Bingham is n=1;
Newtonian additionally has zero yield stress. With R=1,g=4,K=1,n=1,
Q_N=pi; Q_B/pi=0.29716875 (70.28% lower); center speeds 2 vs 0.405.
These values are nondimensional; neither is a measurement of toothpaste,
paint or any particular material. The volume-preserving transport map is
(x,y,z)->(x+t*u(r),y,z), with determinant one. A passive dye sheet thus stretches
without changing material volume. No mixing or molecular diffusion modeled.

Reference: Vatankhah (2011), *Analytical solutions for Bingham plastic fluids in
laminar regime*, Journal of Petroleum Science and Engineering 78(3–4), 596–600,
https://doi.org/10.1016/j.petrol.2011.08.011.
For the no-slip boundary, plug and constitutive equation the model is derived
explicitly above. The reference addresses analytical laminar pipe relationships.

## Lightweight lab
No runtime dependencies, browser WebGL2, two independent fullscreen triangles
(one per specimen). Each ray clips analytically to a cylinder; accumulated
optical absorption/scattering uses passive dye backtraced to initial material
coordinates. The transparent shell is an optical illustration, not a calibrated
refractive transfer solution. Graphs show each profile normalized to its own
maximum. The responsive lab supports pause/resume. Replays reset the initial
dye; they are not a periodic physical trajectory. No GPU simulations, network
services, textures, credentials or remote inference.

## Reproduction
From this directory:
- node --test src/tests.mjs
- (cd src && python3.12 independent.py)
- python3.12 -m http.server 8777 --bind 127.0.0.1 --directory src
  and open http://127.0.0.1:8777/flow.html in a local WebGL2 browser.
- The capture scripts additionally need pinned Playwright/Chromium dev tools
  (npm ci --ignore-scripts, using local cached packages if offline). In another
  terminal: node capture.mjs final H; node capture.mjs final V. Each writes
  192 native frames; encode 24 fps with FFmpeg H264 yuv420p.
- node src/export_geometry.mjs > evidence/mesh.json
- python3.12 src/mesh_check.py evidence/mesh.json
- blender -b --factory-startup --disable-autoexec --threads 4 --python-exit-code 1 --python src/native.py
- python3.12 src/glb_check.py deliver/Advected-Dye-Slabs.glb evidence/mesh.json
The GLB contains only four closed, material-coordinate dye slabs at t=2.4.
It is a geometric approximation of the dye distribution, not the volume
transfer function. Mesh face winding, volume, glTF Y-up and coordinates checked.
The Blender still is a separate geometric/optical witness, not a real fluid shot.

## Cost and promotion boundary
No paid operations. Linux CPU, SwiftShader captures and CPU Cycles are not target
GPU benchmarks. No change to main, portfolio or Documentary Engine. This
experiment does not yet satisfy the portfolio's cinematic hero benchmark.
