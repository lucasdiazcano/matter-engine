# Elastic wrinkles — a solved material instability

**Question:** can one periodic elastic sheet choose visibly different surface
morphologies from identical perturbations solely by changing the compression
tensor, and can the evolving geometry be transported cheaply into a browser?

This is a **dimensionless reduced near-onset model** of an overdamped elastic
film bonded to a local elastic foundation. It is not a full finite-strain
Föppl–von Kármán sheet/substrate solver, an experimental measurement, a liquid
surface, or a calibrated time/length prediction. The disk is a display crop
from a periodic square, not a circular mechanical boundary condition.

## Derivation

For real normal displacement h(x,y) on a periodic square of length L:

```
E[h] = integral { D/2 (laplacian h)^2
                  - Nx/2 (h_x)^2 - Ny/2 (h_y)^2
                  + K/2 h^2 + beta/4 h^4 } dA
h_t = -M delta E/delta h
    = M[-D laplacian^2 h - Nx h_xx - Ny h_yy - K h - beta h^3]
sigma(kx,ky) = M[-D (kx^2+ky^2)^2 + Nx kx^2 + Ny ky^2 - K]
```

D is bending stiffness; K is local foundation stiffness; Nx,Ny are
compressive loads; positive beta is an effective amplitude saturation,
not the nonlocal in-plane elastic coupling; M is mobility. Periodic
boundaries make integration by parts exact and yield dE/dt =
-M integral |delta E/delta h|² <= 0. The continuum threshold in the most
compressed direction is Ncrit=2 sqrt(D K). The fastest growing mode in
that direction has k*=sqrt(max(Nx,Ny)/(2D)). Equal biaxial loading gives an
angularly degenerate ring of growing modes; anisotropy selects orientation.
The finite periodic grid samples discrete modes.

For D=K=M=1, beta=8, L=16 pi, compare Nx=Ny=1.7 (subcritical), Nx=2.5 and
Ny=.9 (one supercritical direction), and Nx=Ny=2.5 (two). Seed=31;
same resolution-invariant band-limited small perturbation, RMS .025.
The solver uses the exact linear Fourier propagator over dt/2 and the exact
nonlinear scalar solution h/sqrt(1+2 M beta dt h²), then a second linear
half-step (Strang split). Strict half-Nyquist truncation removes cubic
aliases in the retained band; the exact nonlinear split generates higher
powers, so this is not an exact Galerkin de-aliasing claim. Convergence is
checked against finer time/space grids. The first-order exact-linear /
explicit-nonlinear scheme is an independent comparator.

Primary research consulted December 22, 2026:
- Huang (2005), *Kinetic wrinkling of an elastic film on a viscoelastic
  substrate*, J. Mech. Phys. Solids, DOI [10.1016/j.jmps.2004.06.007](https://doi.org/10.1016/j.jmps.2004.06.007).
  Abstract/introduction: compression, critical instability, growth and
  wavelength selection. The present scalar foundation is much simpler
  than Huang's full constitutive substrate.
- Stoop, Lagrange, Terwagne, Reis & Dunkel (2015), *Curvature-induced symmetry
  breaking determines elastic surface patterns*, Nature Materials,
  DOI [10.1038/nmat4202](https://doi.org/10.1038/nmat4202). Abstract supports
  generalized Swift–Hohenberg descriptions of curved elastic patterns;
  the curved theory and experimental calibration are **not** implemented.
- *Wrinkling of a film/substrate bilayer with periodic material properties:
  An assessment of the Winkler foundation model* (2024), DOI
  [10.1016/j.ijnonlinmec.2024.104815](https://doi.org/10.1016/j.ijnonlinmec.2024.104815).
  Abstract discusses validity limits of local foundations relative to 3D
  nonlinear elasticity. We use a homogeneous local foundation, not an
  inhomogeneous or semi-infinite continuum.
- G. Strang (1968), *On the Construction and Comparison of Difference
  Schemes*, SIAM J. Numer. Anal., DOI 10.1137/0705041 (symmetric operator
  splitting). Here both subflows are elementary and exact before the
  explicitly documented spectral projection.

## Evidence

See `RESULTS.json` for measured numbers and hashes.
The final guarded solver and codec rerun reproduced all six source and
compact NPZ array sets bit-for-bit. At 128², dt=.04, 475 steps to model
t=19; zero measured energy increases above 1e-10 per step in all three.
The subcritical RMS approaches zero
(6.219e-5); one-supercritical-axis RMS .2144, angular spectral anisotropy
A=.9928; biaxial RMS .1989, A=.0850. A is the power-weighted mean
(kx²-ky²)/(kx²+ky²), not a count of wrinkles. Predicted k*=1.1180;
peak k=1.1250 (one direction) and 1.1524 (two). Maximum measured slope
.352/.373 at t=19: a modest-slope, not deep-fold model. The 128² vs 256²
field relative L2 at t=12 is 1.10e-6 for this seeded case; 64² vs 256² .00868.
At dt=.04 the Strang relative L2 error .001046 versus .009112 for
first-order, relative to the same .01 reference. A single timing run
observed .228 s vs .428 s for the t=12 solve; no general speed promise.

### Browser consumer and bounded temporal transport

Fixed topology: two instances in one indexed draw (31,680 triangles).
The position is displaced by the solved height, not a normal-map-only
animation. The visual film crop and a dark substrate sidewall are artistic
display geometry. The high-quality path reconstructs a periodic C1 Catmull–
Rom height and analytic derivatives per fragment; a lower-cost variant
evaluates them at vertices and interpolates normals. A stylized studio
environment and Schlick conductor response reflect the evolving normals;
no full path tracing, physical spectral calibration, or real area-light
transport in WebGL. The independent Cycles witness uses closed meshes
from the same field, ordinary metallic BSDFs and actual area lights.

Half-float sparse keyframe codec: recursively split at the largest
height/spectral-slope error until every supplied original snapshot is
within .0015 height and .008 slope. Both values are checked again after
Float32 reconstruction. Bounds apply to the **96 supplied samples**, not
unsampled continuous time; the solver itself is resolved at dt=.04.
One-direction/biaxial: 36/31 keys rather than 96, compressed NPZ file
sizes −62.36%/−67.57% versus compressing every FP16 heightmap. Control
10 keys, −89.46%. Browser uses a small WRK1 little-endian half-key format;
it decodes the keys, interpolates only the requested geometry state and
uploads 131,072 bytes (two R32F 128² layers). The pack-only path requested
exactly two local `.wrk` files, no raw arrays, rejected raw fallback, no GL
errors. Validation mode separately reads raw data; no remote assets.

Actual 1920×1080 and 1080×1920 raw vs compact at frame 37:
foreground IoU 1/.999994, common RGB MAE .0802/.0809 of 255. Native
Cycles 48-sample same camera, raw vs reconstructed frame 37 H MAE .0419
of 255 on the observed foreground (includes path-sampling differences).
A 9-repeat matched isolated software draw + synchronous full readback
median high vs vertex-normal at 1920×1080 146.4/73.3 ms; 1080×1920
190.2/80.1 ms; 360×640 55.1/25.8 ms. This includes key decoding and
upload, not file/network retrieval; all timings are software
ANGLE SwiftShader, **not physical GPU or mobile FPS**. Vertex error
against the fragment path ~1.94–1.98 RGB codes, with small visible
highlight jaggies. Prefer fine in final output, consider vertex for
compact only after device measurement.

The local opt-in demo `browser.html?play=1` has play/pause, seek, reset,
resolution budget and fine-normal control. Actual 390×844 emulated
viewport test held picture and time during pause, sought to 95, toggled
quality, reset and resized to 844×390 viewport (844×279 canvas); controls
remain outside the rendered canvas in both orientations, no raw fetch/errors. Playback
uses the model's sampled times; actual interactive cadence depends on
hardware. No portfolio, Doc Engine, approved clouds or published site
was changed.

### Visual review and negative results

First Cycles rig blew highlights, was revised to narrower, weaker lamps
and deeper alloy. OIDN unavailable in this build, so no denoised claim.
A full Cycles-animation trial with concurrent renders at 96 max samples
was discontinued after early frames took 10–15 seconds each; did **not**
pretend to finish that clip. Native H/V final Cycles 128-max-sample
stills rendered in 57.85/76.87 seconds; control H at 48 samples in 6.56 s.
The V upper specimen shows an angular studio reflection: remaining
optical polish, not a validated photo. Cycles is independent still
evidence; the delivered videos are actual **WebGL** native captures.

Original WebGL bilinear/vertex shading had highlight stair-stepping and
triangular rim artifacts. Cubic gradients, per-fragment derivatives
and distinct edge material vertices made highlights coherent. A four-tap
grazing visibility candidate added a washed-out look and materially
increased software drawing time, so the extra samples were discarded.
The final 96 actual H and 96 actual V native frames depict the growth
and orientation of the solved displacement, fixed camera. Encoded H/V
24 fps, four seconds each, 192 distinct decoded frames. Contact sheets
and individual decoded moments inspected; vertical label initially
touched the rim, corrected with margins and explicit threshold wording.
No generated intermediate video frames, no voice/music in this technical
witness. Decoded whole-frame sample mean RGB difference from native
composited source <=1.693/255. Visual result is a new **material**;
it does not replace or beat the approved cumulonimbus cloud.

## Reproduction (local, $0)

Python 3.12.16, NumPy, Pillow, Blender 4.3.2 CPU, FFmpeg 7.1.6,
Node 24 / Playwright and Chromium 158 with software SwiftShader.
No packages installed in the repository, no hosted CI or paid API.
Browser harness accepts local `PLAYWRIGHT_MODULE` and `CHROMIUM_BIN`
if dependencies are elsewhere. Run from this experiment directory:

```sh
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
python3.12 -m unittest -v test_model.py test_compact.py
OUT=/tmp/elastic-wrinkles
python3.12 simulate.py "$OUT"
python3.12 compact.py "$OUT"
python3.12 export_browser.py "$OUT" data
python3.12 -m http.server 8765 --bind 127.0.0.1  # separate local terminal
# in a second terminal:
node browser_admission.cjs
node browser_demo_test.cjs
node browser_benchmark.cjs "$OUT/benchmark"
node browser_capture.cjs "$OUT/web" full
python3.12 compose.py "$OUT/web" "$OUT/delivery"
for L in H V; do
  blender -b --factory-startup --disable-autoexec --python render_blender.py -- "$OUT" "$OUT/cycles-hero" "$L" hero
done
blender -b --factory-startup --disable-autoexec --python render_blender.py -- "$OUT" "$OUT/cycles-control" H control
python3.12 poster.py "$OUT" "$OUT/Elastic-Wrinkles-Cycles.png"
```

The preview/compact cycles mode reproduces the matched frame at lower
resolution (run raw preview H and compact H in separate dirs).
Promotion next: evaluate curvature-aware nonlinear membrane model and
actual target hardware; test isolated light response without compromising
existing portfolio objects. The independent experiment is not a release.
