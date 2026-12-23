# Internal wave packet: phase, energy and three-dimensional iso-surfaces

Independent, reversible CPU scientific witness. No portfolio/Documentary Engine integration. No paid services.

## Hypothesis

For a small-amplitude traveling internal wave packet in a uniformly stably stratified fluid, crests can propagate downward while packet energy propagates upward. Rendering the signed vertical-displacement isosurfaces should show the internal structure rather than a generic moving haze. This demonstrates a new reusable spectral-medium visualization capability, **not** nonlinear fluid simulation or a measured ocean event.

We use an inviscid nonrotating linear Boussinesq model:
`du/dt = -grad(p) + b ez`, `db/dt = -N² uz`, `div(u)=0`.
For each nonzero horizontal wavevector, project onto the plane perpendicular to k. Let `q = |k_h|/|k|`, `p = P(k)ez/q`, `omega = N q`. The traveling complex branch is
`u_hat = p A exp(-i omega t)`, `b_hat = -i N A exp(-i omega t)`;
physical fields are their real parts and `xi_z = -b/N²`. Only kx>0 is retained, so the conjugate branch enters by taking the real part. Analytical frequencies and amplitudes, not a frame-dependent noise field. The group velocity is the gradient of omega; k·cg=0 for every mode. Moving the full packet at phase velocity is an intentionally wrong control.

Domain 16×12×16 m, periodic, N=1 rad/s, center harmonic (10,0,-14), Gaussian standard deviations 1.6/1.2/1.6 modes. Initial complex vertical displacement envelope 0.055 m. Five measured circular centroids use phase-averaged local energy (complex polarization vectors included), not a visualization opacity centroid. Time 0–42 s, 121 native model states.

## Evidence and limitations

- Independent pressure-projected RK4 at 40/80/160/320 steps: maximum absolute errors 0.0049411 / 0.00030950 / 0.000019351 / 0.0000012095, approximately fourth-order convergence.
- Relative energy drift 1.11e-16; largest measured scaled spectral divergence 1.25e-15. Common-point 48,96,192 grid differences 2.08e-17: same explicitly truncated spectrum, **not** a proof of nonlinear continuum convergence.
- Actual energy centroid rises 2.92123 m while spectral-weighted phase propagation predicts a decrease of 2.92096 m. Group-based prediction is within a millimetre of actual centroid in this setup. The phase-transport control is wrong by ~5.84 m vertically.
- Perturbed total stratification stays positive on the sampled grids/times; minimum sampled nondimensional value 0.7438. No breaking, turbulence, rotation, viscosity, or nonlinear interactions modeled. Stable stratification assumption and periodic geometry restrict applicability.
- Initial volume-only renderer looked like stripes clipped into a ball. More oblique view blended the signed colors into grey haze. Both rejected. VTK Flying Edges extracts true level sets of vertical displacement +9 and -9 mm, rendered as distinctly colored closed 3D surfaces; the surfaces are **visualization markers, not material interfaces**. The arrows show group/mean phase prediction; circle is interpolated from measured energy centers. View is fixed; motion is in the actual field.
- Mesh sampling 96×64×96 → 144×96×144 → 192×128×192, independent direct Fourier level evaluation at 2048 deterministically sampled mesh vertices at t=21 s. RMS error 0.59735 → 0.27036 → 0.14357 mm; ~76% reduction. P95 1.1874 → 0.5308 → 0.2852 mm. More triangles are required (47748 →108980→194692 at same instant), not a performance optimization. Higher resolution has smoother rims. Iso-surface styling remains a technical visualization, not photoreal water.
- Precomputed meshes about 5 MB per state. Browser software rasterization and PNG timing do **not** establish interactive GPU performance. Do not integrate on portfolio until compact geometry/streaming and target GPU gates pass.

## Reproduce

Python 3.12, NumPy 2.3.5 and VTK 9.3.1. In this directory:
```
OPENBLAS_NUM_THREADS=1 python3.12 -m unittest -v test_wave
OPENBLAS_NUM_THREADS=1 python3.12 generate.py
OPENBLAS_NUM_THREADS=1 python3.12 mesh.py
OPENBLAS_NUM_THREADS=1 python3.12 mesh_check.py
MPLCONFIGDIR=/tmp/matter-mpl OPENBLAS_NUM_THREADS=1 python3.12 spacetime.py
npm install --ignore-scripts --no-audit --no-fund three@0.180.0 @sparticuz/chromium@158.0.0 playwright@1.62.1
python3.12 -m http.server 8765 --bind 127.0.0.1
# second terminal: node browser-test.cjs; node capture.cjs --pilot; node capture.cjs
```
Files in data/ are generated, not committed. `capture.cjs` captures actual native 1920×1080 / 1080×1920 frames via device scale 1.5; `--pilot` uses scale 1.0. Use FFmpeg to encode at 24 fps. No sound (this is a silent technical witness, not a documentary).

## Primary references

- D. E. Mowbray & B. S. H. Rarity (1967), *A theoretical and experimental investigation of the phase configuration of internal waves of small amplitude in a density stratified liquid*, [JFM 28, 1–16](https://doi.org/10.1017/S0022112067001867) (laboratory wave beams).
- *On Internal Wave Groups*, Journal of Physical Oceanography 29 (1999), pp.1085–, [publisher](https://journals.ametsoc.org/view/journals/phoc/29/6/1520-0485_1999_029_1085_oiwg_2.0.co_2.xml), group/phase directions in uniform stratification.
- R. Godoy-Diana, J.-M. Chomaz and C. Donnadieu (2006), [JFM 548, 281–308](https://doi.org/10.1017/S0022112005007536), laboratory salt-stratified tank, with additional mean-flow effect not modeled here.

No claim of matching measured tank data. The model is a controlled linear case only.

## Acceptance for this experimental witness

10 deterministic unit tests passed; Python compile and JavaScript syntax checks passed. Browser at 390×844 verified pause, stable paused index, seek, resume, no horizontal overflow and no WebGL/page errors. Native H/V 121 frames each, 24 fps, 5.041667 s, no frame synthesis. Actual encoded frames and cropped interior all unique; saturated geometry masks independently unique, minimum changed mask pixels 3743 H / 4099 V at 640×360 / 360×640. Every mesh vertex stays in the camera rectangle: closest normalized margins 0.3056 H and 0.1516 V. Reviewed decoded contact sheets over the full timeline and mobile capture individually. Software Chromium native FHD capture median 574.97 ms H / 603.65 ms V (includes mesh transfer, draw and PNG). Renderer records 2 draws, 209288 triangles at final state. These are not target GPU frame rates. See metrics.json, mesh-check.json, browser-metrics.json, capture-metrics.log and video-metrics.json. The mathematical phenomenon is supported; the optical realism and streaming performance are not ready for the public hero.

Final validated source, including the parameter guards, regenerated all 121 mesh binaries byte-identically (mesh-replay.sha256). No video/artifact files in Git; evidence ZIP contains the inspected decoded contacts, rejected visual pilots, and reproduction source.

### Security maintenance (2026-12-23)
The optional VTK pin is now 9.5.1 to resolve the known 9.3.1 advisories
PYSEC-2025-224, PYSEC-2025-225 and PYSEC-2025-226. Existing published
experimental measurements remain labeled with their original environment;
new local extraction compatibility was checked with the updated pin.
Only synthetic fields generated by these scripts are supported. Do not
load untrusted external meshes or image files.
