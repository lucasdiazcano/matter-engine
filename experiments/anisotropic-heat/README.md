# Anisotropic heat diffusion witness

**Question:** if two homogeneous solids receive the same initially spherical
thermal pulse and have the same mean diffusivity, how much does the full
orientation-dependent diffusivity tensor change the 3D spread? Can the
smooth Gaussian field be displayed without a 3D texture or a raymarch loop?

Primary mathematical reference: Biriukov and Price, *Stable anisotropic
heat conduction in smoothed particle hydrodynamics*, MNRAS 483(4),
4901–4909 (17 Dec 2018 online / 2019 issue), [DOI
10.1093/mnras/sty3413](https://doi.org/10.1093/mnras/sty3413), equation 1
and §3.2 (3D constant heat conduction tensor). The paper's SPH scheme is
not implemented here; we use a Fourier solution for the special constant,
symmetric positive-definite tensor and periodic boundary. Normalize
excess heat to integral 1, assuming constant volumetric heat capacity.
Units mm and seconds, diffusivity mm²/s. Values .28, .065 and .018 are
synthetic, not measured properties of a named crystal. No phase change,
material deformation, finite experimental boundary, phonon dynamics or
temperature-dependent coefficients are modeled.

## Method and predeclared checks

For the continuum field `q`, solve `dq/dt = div(D grad q)`. On the
periodic cube of side 6 mm, `qhat(k,t)=qhat(k,0) exp(-t k^T D k)`.
The zero mode is unchanged, and nonzero modes monotonically decay;
the propagator is exact in time for the retained discrete spatial modes.
Use odd grids to avoid an ambiguous mixed-derivative Nyquist mode.
Arbitrary smooth real initial fields are supported; finite Fourier
truncation is **not** positivity preserving. The coarse 25³ cases
demonstrate ringing (minimum -0.00352), not a reason to clamp or
renormalize. Increase sample resolution for narrow or nonsmooth sources.
The 73³ tests require relative L2 < 1e-9 versus an independent direct
periodic Gaussian image sum, no numerical drift in conserved mean.
Multiple shifted pulses, signed mixed Fourier modes, rotation, semigroup,
L2 monotonicity, image-sum tail convergence and invalid tensors have tests.

On infinite space, for a Gaussian with initial covariance `σ² I`,
`C(t)=σ² I+2tD`; `q=exp(-x^T C^-1 x/2)/((2π)^1.5 sqrt(det C))`.
Compare a full rotated tensor (34° about z, -23° about y) to isotropic
trace/3 and a deliberately wrong diagonal-only approximation. The
latter retains coordinate-axis diffusivities but discards off-diagonal
coupling; compare covariance and principal orientation without conflating
a different total heat. The periodic covariance is measured over one
cell; a small wrap/tail error relative to infinite-space covariance
is expected. The analytic display evaluates the infinite-space
Gaussian within a fixed view, not a periodically wrapped volume image.
The visual shapes at Mahalanobis radii derived from chi-square(3)
quantiles enclose 50% and 90% of infinite-space heat, not material
interfaces.

For a ray, complete the square in the quadratic of the Gaussian and
integrate with the error function on the ray-box interval. An independent
2048-step midpoint quadrature of the same rays checks actual 32² float
FBO readback (two tensors × three times). No textures, no raymarch loop;
two scissored draw calls for the two samples. Use a fixed logarithmic
color transfer and Beer-like opacity for the optical illustration, not
measured infrared, blackbody radiation or photometry. The two contours
are illuminated diagnostic surfaces with principal-plane arcs.
First pilot was rejected: fastest axis was nearly parallel to view
and the box edges were clipped. Second pass uses a more perpendicular
camera, clear heat contours; principal meridians added for depth.
Mobile layout repaired. Still a deliberately simple scientific witness,
not a production material or portfolio-level hero.

Native Blender 4.3.2: procedural Gaussian volume node material in a
scaled proxy (local ±3.6 standard deviations; omitted infinite Gaussian
tail is ~0.095%, visualization only), emissive diagnostic shells,
animated scales and peak. CPU Cycles no denoising; compare native
still at two times and exact native property readbacks. File units
mm via scene unit scale. The exported GLB is **only the four diagnostic
contour meshes** with positions/scales explicitly in metres; it has no
Gaussian volume shader. Blender exported four separate co-timed
193-key scale animations starting at frame 1. The tailored packer validates
clock and distinct channels, compacts each to the precomputed linear
key schedule with no lost sampled motion, restores one 8s clip starting
at zero, keeps exact geometry prefix and verifies actual GLTFLoader
poses. No default settings or consumer code changed.

## Reproduce locally

Use Python 3.12, NumPy/SciPy, Blender 4.3.2, FFmpeg and a pinned local
browser environment (Three 0.180.0, @sparticuz/chromium 158.0.0,
Playwright 1.62.1). No remote generation or paid service.
From this directory:

```sh
export OPENBLAS_NUM_THREADS=1
python -m unittest -v test_heat
python -m compileall -q .
OUT=/tmp/anisotropic-heat-witness
mkdir -p "$OUT/evidence/native"
python benchmark.py "$OUT/data"
cp index.html capture.mjs check-glb.html check-glb.mjs "$OUT/"
blender --background --factory-startup --disable-autoexec --threads 3 \
  --python-exit-code 1 --python native.py -- "$OUT/evidence/native" "$OUT/data/demo.json"
mv "$OUT/evidence/native/Heat-Contours.glb" "$OUT/evidence/native/Heat-Contours-exporter.glb"
python pack_glb.py "$OUT/evidence/native/Heat-Contours-exporter.glb" \
  "$OUT/evidence/native/Heat-Contours.glb" "$OUT/evidence/native/native-validation.json" \
  "$OUT/evidence/native/pack-validation.json"
python mesh_audit.py "$OUT/evidence/native/Heat-Contours.glb" "$OUT/evidence/native/mesh-validation.json"
# Link existing pinned node_modules into OUT.
cd "$OUT"
python -m http.server 8060 --bind 127.0.0.1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
node capture.mjs preview
node capture.mjs full
node check-glb.mjs
```

Run validate_gpu.py on evidence/gpu-diagnostic.json; then encode the
192 frames for each aspect at 24 fps and use verify.py with the FFprobe,
SSIM and decoded framemd5 receipts. See results.json for actual validation.
The GPU benchmark is software Chromium only; no target Mac/GPU, no
consumer integration, no claim of physical radiance. The private branch
contains only experiment sources and small numeric evidence.

## Observed result — 2026-12-23

- 36 independent image-sum comparisons (six rotated SPD tensors ×
  three grids × two times). Max relative L2 at 25³: 0.0056110;
  49³: 3.3873e-8; 73³: 1.0205e-15. Max sampled total heat drift
  4.441e-16. Finest negative value -5.393e-16, coarse -0.003520:
  keep the failure, do not silently enforce positivity. Single measured
  median FFT propagation 0.178/1.653/16.497 ms; not a guaranteed latency.
- At 1.2 s the same normalized total heat produces spread ratio 2.635
  (measured periodic tensor covariance) versus 1 for isotropic.
  The diagonal-only baseline incurs 54.53% relative covariance error
  and 40.26° principal-axis error. This is a homogeneous synthetic model.
- Actual float-FBO 6,144 rays versus 2,048 integration samples per ray:
  max absolute optical column error 5.314e-7 mm, active relative max
  9.204e-6, no GL errors. The view omits a bounded infinite Gaussian
  tail outside the cube; at final time union bound 2.565e-5 for anis.
  Both optical endpoint color and meridians are display conventions.
- Native 4.3.2 Cycles 1280×720 CPU, 96 spp no denoiser, two stills
  34.016/57.859 s, peak 299232 KiB. 386 specimen poses, maximum
  volume scale / contour scale / peak error 1.174e-7 mm /
  1.183e-7 mm / 2.867e-8. Inspected native output; smooth colored
  heat field is not textured or photographic crystal matter.
- Native export initially four clips (starting 1/24 s, 772 keys).
  The repack uses one 8 s four-scale-track clip, 96 keys (87.56% fewer
  keys, only ~1.04% whole-file savings), 824704 geometry bytes untouched.
  Actual GLTFLoader/AnimationMixer tested 3,667,772 vertex poses;
  max relative surface error 0.0006862, covariance error 0.001241,
  center error 9.969e-11 m. Four closed welded 4514-vertex/9024-triangle
  meshes, sphere tessellation relative volume error 0.001783; the
  exported contour meshes remain simple visual proxies.
- FHD independently recomposed horizontal and vertical, 8 s ×24 fps,
  384 native captures, 192 unique decoded frames each. All 167 physical
  evolution steps change each subject ROI; all 191 transitions changed
  (remaining time is camera motion during physical hold). SSIM
  .998987/.999128, zero GL errors, max uniform readback 4.733e-7,
  software screenshot median 145.8/130.1 ms, not target GPU fps.
  Actual mobile 390×844 pause/resume passes and capture inspected.
  The data-derived contour uniform changed one preview by a maximum of
  one 8-bit level; fully recaptured final versions instead of assuming
  bit identity. No audio; this is a technical witness, not a documentary.
- Seven focused tests pass. No consumer promotion, no target GPU test,
  no hosted CI, no cost.

Raw numeric comparisons: [benchmark-results.json](benchmark-results.json).
Final gates: [results.json](results.json).

To generate the receipt files expected by verify.py, from OUT:
```sh
mkdir -p ../deliver
for a in H V; do
  ffmpeg -v error -y -framerate 24 -i "evidence/$a/%04d.png" -frames:v 192 \
    -c:v libx264 -crf 17 -preset fast -threads 3 -pix_fmt yuv420p \
    -movflags +faststart "../deliver/Heat-Direction-$a.mp4"
  ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration,r_frame_rate \
    -of json "../deliver/Heat-Direction-$a.mp4" > "evidence/ffprobe-$a.json"
  ffmpeg -v info -framerate 24 -i "evidence/$a/%04d.png" -i "../deliver/Heat-Direction-$a.mp4" \
    -lavfi "[0:v]format=yuv420p[a];[a][1:v]ssim" -frames:v 192 -f null - \
    > "evidence/ssim-$a.log" 2>&1
  ffmpeg -v error -i "../deliver/Heat-Direction-$a.mp4" -f framemd5 "evidence/frame-$a.md5"
done
```
Then run validate_gpu.py and verify.py from the experiment source directory.
