# Brittle fracture / dynamic photoelasticity witness

2026-12-22, private experimental material. This is a **reduced discrete
spring-lattice calculation**, not a calibrated constitutive model of glass or
a full continuum peridynamic/phase-field solver. No asset, service, or consumer
project is required. The scientific and visual novelty here is coupling a
computed crack trajectory to a wavelength-dependent optical diagnostic, and
rebuilding the fracture surface in the viewer from compact motion instead
of streaming mesh snapshots.

## Research and mathematical model

- Pechenik, Levine and Kessler, *Steady-state mode I cracks in a viscoelastic
  triangular lattice* (2002), [paper](https://arxiv.org/abs/cond-mat/0002314),
  DOI [10.1016/S0022-5096(01)00061-8](https://doi.org/10.1016/S0022-5096(01)00061-8).
  Central-force brittle triangular bonds motivate the discrete model. Their
  Kelvin damping is not the same as our simple local drag.
- Silling (2000), [Reformulation of elasticity theory for discontinuities and
  long-range forces](https://doi.org/10.1016/S0022-5096(99)00029-0).
  This provides context for discontinuous constitutive models; our nearest
  neighbour lattice is not claimed to implement the full peridynamic theory.
- [Visualization method for stress-field evolution during rapid crack
  propagation using 3D printing and photoelastic testing techniques](https://doi.org/10.1038/s41598-018-22773-0)
  (2018): circular polariscope / plane principal stress difference.
- [Loading-rate-dependent transition in dynamic crack branching: From
  quasi-stable propagation to stochastic micro-branching](https://www.sciencedirect.com/science/article/pii/S0013794426006831)
  (October 2026). Useful motivation for checking load and rate separately,
  not validation of our model or its branch count.
- Wyman, Sloan & Shirley (2013), [CIE analytic fits](https://www.jcgt.org/published/0002/02/01/).
  Reuse the existing sibling photoelastic-disk spectral implementation, which
  uses 2 nm sampled Planckian illumination and approximate CIE XYZ functions.

Rest spacing, mass, and spring stiffness are one (dimensionless).
Each surviving nearest-neighbour bond has stored energy
`U_b = k (|x_j - x_i| - 1)^2 / 2` and equal/opposite central force.
Break irreversibly when tensile extension exceeds its seeded critical
stretch. Integrate semi-implicit Euler with implicit linear local drag;
prescribe displacement from zero using a smoothstep ramp on upper/lower
grips, free lateral sliding. A left notch removes bonds crossing the midline
before t=0. Boundary work is estimated by trapezoidal reactions; the energy
residual includes time-integration and discrete rupture/work error, not a
claimed exact conservation law.

Default: 84 x 48 nodes, same seed32, critical stretch .065 ±5%, damping .1,
dt .02, duration 240, ramp 120. Opening difference from .8 to 1.5 is the sole
control variable. Model times are not SI seconds. Stress tensor is each
node's half-sum of active bond force dyadics divided by the triangular
reference cell area sqrt(3)/2; one graph smoothing pass uses only surviving
bonds. Principal difference `Δσ = sqrt((σxx - σyy)^2 + 4 σxy^2)`. Under ideal normal-incidence crossed circular polarizers,
wavelength intensity `I/I0 = sin²(π C h Δσ / λ)`.
The display uses illustrative `Ch = 25 µm` per dimensionless stress unit
(15/25/35 selectable). This uses the ideal physical relation, **not a measured
stress-optic coefficient or numerical stress intensity factor**. The maximum
sampled stress difference .07293 gives <2.56 µm at all three settings, inside
the 3 µm LUT. The plain view uses a bounded GGX/Schlick approximation and
angular area-light reflections, not a traced polarizer or physical resin.

## Geometry and codec

Deleting every triangle with a failed edge would remove 3.61% of the reference
area in the stronger specimen (0.474% with the original notch in the control).
Instead preserve the original triangular cells: intact triangles stay whole;
damaged triangles split into barycentric dual cells. Intact edge midpoints
are shared, broken ones use owner-local affine gradients fit from surviving
bonds. Centroids are common only to connected vertex components. Extrude the
reconstructed face geometry, draw outer and newly exposed fracture walls.
Choose the diagonal that maximizes the minimum signed area; refuse frames
with both diagonals folded. This preserves material attribution rather than
erasing failed triangles; physical area may change. No contact solver,
continuum convergence, exact surface manifold or collision-free motion is
claimed. The serrated lattice-scale geometry is a visible model limitation.

Compare:
1. float32 nonindexed triangles + tensor values (reference);
2. quantized int16 indexed frame snapshots compressed with gzip (bandwidth
   baseline; optional cache);
3. BFM1 motion: one rest lattice, exact integer rupture steps, quantized
   displacement for 144 sampled times. Browser reconstructs spring stress,
   all live interfaces and split cells; no regenerated textures, no
   per-frame network requests after loading its local asset. Store int16
   deltas at 1/32768 spacing; max error 1.526e-5 model units. Topology clock
   exactly verified across every sample. Each view uses one indexed draw,
   two views use two draws. This is not the portfolio's 12-triangle hero.

## Results / negative findings

- Weaker opening: 0 additional failures, only the seeded notch; stronger:
  194 additional failures, rightmost failed edge advanced 70.06% of total
  specimen width beyond its initial notch extent. Both final bond graphs are
  still connected, so do not call it completely split.
- dt .08/.04/.02 first new break 85.36/85.32/85.32 and relative final energy
  ledger residual .321/.170/.093%; final failure counts 166/173/194.
  Thus onset is stable at these tested time steps but the final branching
  path is not temporally converged. Other seeds and the finer lattice also
  change the path/count. We retained these negative results.
- A fixed diagonal folded some cells; choosing the better signed diagonal
  corrected the selected .02 sequence. .04 trajectory still had six rejected
  samples out of 96; don't silently render folded cells. Both selected .02
  sequences passed all144 native samples; after BFM1 quantization min signed
  triangle area .009887 and .069844. Runtime checks reject invalid cells.
- Early clamped grips caused boundary failures; they are not a realistic
  replacement for the specified sliding grips. Stronger loading (2.4) causes
  extensive folded cells, rejected. Plain Cycles 64-sample glass and mineral
  lookdev was flat/noisy (no OIDN available); macro glass still visibly noisy,
  so the delivered optical comparison uses the actual WebGL renderer rather
  than implying a photorealistic 3D fracture.
- BFM1 motion streams: 2,021,177 and 1,939,646 compressed bytes versus
  20,455,542 and 18,067,589 for gzip indexed snapshots. 90.1% and 89.3%
  reduction. Compared with raw actual full HD renders at 0/72/143, BFM1
  foreground union RGB MAE <=.0751/255 and IoU >=.99997; edge max differences
  remain (see measured metrics). No arbitrary interpolation of the break mask.
- Actual WebGL2 SwiftShader software: matched warm 9-trial median rendering
  + reconstruct + upload + full synchronous readback, H 62.5 ms BFM1 vs
  48.0 ms cached geometry; V 64.2 vs53.8 ms; 390x844 21.7 vs18.9 ms.
  Thus bandwidth improvement costs CPU/GPU work; not an FPS improvement,
  not physical mobile hardware. 288 native samples rendered successfully,
  measured failure count exact and no GL errors. Target GPU and consumer
  integration remain unverified; no main/portfolio/Doc Engine changes.

See `metrics.json` for recorded empirical results. Sources are academic
references, not redistributed articles. All source and fixture geometry are
locally authored.

## Reproduce locally

Python 3.12 + NumPy (mathematics); Pillow and FFmpeg for the MP4 plates; optional
Blender 4.3.2 and Playwright/Chromium for lookdev and browser evidence.
No installation or execution of heavyweight AI models.

```sh
cd experiments/brittle-fracture
python3.12 -m unittest -v test_fracture.py
OPENBLAS_NUM_THREADS=1 python3.12 experiment.py output --indexed-cache --extended
cd output/web
python3.12 -m http.server 8611 --bind 127.0.0.1
# open http://127.0.0.1:8611/browser.html in a WebGL2-capable local browser
# separate terminal, from experiment directory:
node validate_browser.cjs http://127.0.0.1:8611/browser.html validation
python3.12 compare_pixels.py validation
node capture.cjs http://127.0.0.1:8611/browser.html native
python3.12 finish.py native output/web/fracture/meta.json delivery
```

Set PLAYWRIGHT_MODULE and CHROMIUM_EXECUTABLE if using another local install.
Capture/validation explicitly request SwiftShader as a reproducible software
baseline. Use native device WebGL separately for a hardware benchmark. For a
minimal interactive lab, omit --indexed-cache and --extended; no mesh cache
is necessary. The two H/V MP4s are silent technical material demonstrations
of every sample, 144 native frames each at 24 fps (6 s). No repeat loops,
optical-flow interpolation, audio, or calibrated laboratory claim.

Next independent experiment: use a genuinely mesh-convergent cohesive-zone/
phase-field or adaptive peridynamic method and independently validate
stress concentrations, contact, realistic fracture surfaces and device cost.
Keep the current portfolio's approved clouds and all consumers untouched.
