# Connected capillary graph witness — 2026-12-23

**Scope:** independent, private opt-in Matter Engine lab; not a new portfolio
hero, not a real porous medium measurement or a consumer feature. This
continuation of the independent capillary bundle demonstrates how pressure
coupling can change which pore advances fastest. Keep the original cloud
and all consumer repositories untouched.

## Physical model and sources
- Washburn, *The dynamics of capillary flow* (1921),
  [Phys. Rev. 17, 273](https://doi.org/10.1103/PhysRev.17.273).
- Qin and van Brummelen, *A dynamic pore-network model for spontaneous
  imbibition in porous media* (2019),
  [Advances in Water Resources 133, 103420](https://doi.org/10.1016/j.advwatres.2019.103420).
- Ashraf, Visavale and Phirani, *Spontaneous imbibition in randomly arranged
  interacting capillaries* (2018), [Chemical Engineering Science](https://www.sciencedirect.com/science/article/abs/pii/S0009250918305281).
  Accessed abstracts/available source descriptions 2026-12-23. The authors'
  far richer pore-body/film-flow results are not reproduced by this model.

For a fully wet circular edge of length L and radius r,
G=πr⁴/(8μL), Q=G(pa−pb). A partially wet terminal edge with front position
x has Gf=πr⁴/(8μx), vented gas pressure zero, liquid meniscus pressure
−Pc=−2γcosθ/r. Thus Qf=Gf(pnode+Pc) and dx/dt=Qf/(πr²). Massless junctions
satisfy the Kirchhoff volume balance. A known inlet pressure fixes gauge;
the weighted Laplacian with front conductances is positive definite for a
connected prewetted network. Integrate moving interfaces with adaptive
DOP853 and a terminal first-breakthrough event; independently check Radau.
There is no imposed equal-front speed or clipping of negative Qf.
Reject unresolved zero/receding front motion, disconnected or ill-conditioned
graphs, invalid geometry, source limits, or missing event. The model starts
with all wet graph edges filled and terminal fronts at 1.5 mm; it excludes
initial inertial singularities, contact-line pinning and dynamic angle,
junction storage, wetting layers, air pressure/resistance, trapping,
capillary barriers, gravity and post-breakthrough invasion.

The balance audits use independent forms: inlet flow minus total advancing
front flux (node residual), integrated injected volume minus change in
terminal liquid volumes, and viscous dissipation ΣQ²/G versus inlet pressure
work plus capillary work ΣPc Qf. SI units. The visual cutaway is a cylinder
display with flat piston ends, not a full meniscus shape/real glass optics
solver. Junction markers are schematic, excluded from stored volume.

## Hypothesis and experimental controls

Fluid μ=0.12 Pa s, γ=0.035 N/m, θ=30°, assumed density 1000 kg/m³.
Maximum sampled front Re .004557, Ca .009847, Bo .005416; wet edge
Re ≤.003755, Ca ≤.007724 in displayed interval. These support the
quasi-steady idealization, not proof of experimental calibration.

1. **Y split:** compare two independently supplied 6 mm capillaries
   (r=100 and 120 μm) to the same fronts sharing a 2 mm long,
   100 μm radius upstream edge. At the independent first arrival
   t=2.226922467 s the independent small/large = 5.511/6.000 mm,
   while shared = 3.532/3.197 mm; the leading radius is reversed and
   the common supply slows both. First arrival in the shared model is
   small pore at 6.0178213 s. These controls do not have identical
   upstream geometry.
2. **Loop:** both sides have 3 mm prewetted feeds (r=149,125 μm), same
   two terminal radii 79,139 μm and 6 mm maximum front lengths. Add a
   prewetted bridge 4 mm long, r=145 μm, between their junctions.
   No-bridge prefilled volume 0.356502 μL, with-bridge 0.620710 μL,
   before counting same initial fronts; compare only injected volume
   after t=0 and common time, not total volume or identical prefill.
   At 3.374345772 s, without connection small/large=5.820/5.226 mm,
   with bridge=5.607/6.000 mm. First arrivals: no connection small at
   3.596518651 s, open connection large at 3.374345772 s.
   Positive measured bridge flow toward the large pore = 0.023637–
   0.042279 μL/s before first arrival. A marker advances using mean
   velocity Q/(πr²), wraps to show the flow direction; it is not a
   conserved tracer particle crossing junctions.

An exploratory seed-42 sample of 200 parameter sets found 13 reversals,
187 no reversals, 0 rejected in that specific range. This is not a fitted
distribution or universal probability; the displayed loop was selected
from rounded inversion examples, not a random representative. An explicit
negative-flow test rejects a different geometry. All raw outcomes retained
in ensemble.json. Neither image depends on accelerating the fronts by hand:
the display slows simulated time to 145 frames at 24 fps per case, with
actual simulation clock shown; each comparison stops at the first
breakthrough of either configuration.

Ten unit tests include analytic single and symmetric Y arrival equations,
wet-edge subdivision invariance, symmetry zero bridge flux,
independent Washburn trajectory, energy/volume, negative-flow rejection,
invalid geometry and bounded event inputs. On three models DOP853 vs
Radau max position difference 6.62e−13 m, max breakthrough difference
5.90e−11 s; volume mismatch ≤4.66e−25 m³ and relative energy mismatch
≤6.97e−16 across sampled states. All tests use the same defined reduced
model, not an independent real-fluid experiment. See metrics.json.

## Browser and asset witness
Real WebGL native geometry, fixed camera, distinct 16:9 and 9:16
compositions. Meshes have true model radii/lengths in mm; cutaway
shell and cap marks are display surfaces. Same liquid in all branches.
The initial responsive pilot clipped numeric rows because canvas height
participated in layout; rejected and corrected using a bounded grid and
absolute canvas. Inspect final screenshots at both aspect ratios and
verify actual decoded frame count/temporal movement. Timing is software
render + screenshot and transfer, not target-GPU frame rate.
A separate terminal wet-region GLB is in metres and contains five
independent closed cylinders (three fully wet edges and two advancing
fronts), not a fused porous solid. Imported with Blender 4.3.2 and checked
manifold after joining coincident glTF split normals, positive volumes,
max relative cylindrical tessellation error .000714. Model volume is
not inferred from display overlap at junctions.

## Reproduce locally
```sh
python3.12 -m unittest -v
OPENBLAS_NUM_THREADS=1 python3.12 experiment.py
OPENBLAS_NUM_THREADS=1 python3.12 ensemble.py
npm ci --ignore-scripts --no-audit --no-fund
python3.12 -m http.server 8771 --bind 127.0.0.1 &
server=$!
trap 'kill "$server"' EXIT
node capture.cjs pilot
node capture.cjs
blender -b --factory-startup --disable-autoexec --threads 2 --python-exit-code 1 \
  --python export_mesh.py -- "$(realpath ../evidence)"
blender -b --factory-startup --disable-autoexec --threads 2 --python-exit-code 1 \
  --python verify_mesh.py -- "$(realpath ../evidence)"
```
Use pinned optional research requirements; no new engine dependencies,
services, consumer changes, GPU/phone claims, or expense.

## Observed validation (Linux CPU, 23 Dec)
- Python 3.12; NumPy 2.3.5/SciPy 1.17.0, ten tests passed; JS syntax and
  pinned offline npm installation verified. 200 exploratory cases, seed 42.
- 580 native full-HD WebGL frames, H 1920×1080 and V 1080×1920, 290 each
  at 24 fps (12.083333 s), all decoded frames distinct and each chapter's
  geometry-only ROI 145/145 distinct. Per-frame minimum SSIM .998852 H,
  .998912 V. The 16–39 draw calls per pane are actual WebGL stats, not
  a claim about future one-draw-call hero integration. Median synchronous
  capture including PNG screenshot and transfer 291.15 ms H, 323.37 ms V
  under software WebGL. No target GPU claim.
- 64 actual pixel probes: subtract a same-camera start image and measure
  the end of newly cyan liquid along each projected axis; median absolute
  error 1.188 px, maximum 2.407 px, including cap thickness and raster
  threshold. Browser geometry length values match solver data exactly.
  390×844 mobile emulation: pause held the same frame, seek reached frame 110,
  mode switch reset to zero, resume progressed, no overflow or GL/JS error.
  H/V decoded contact sheets and mobile capture inspected. A final code-only material reuse change was tested by repeating 12 pilot frames: max RGB delta zero in both layouts. Silent scientific
  lab demonstration; not a narrated or photorealistic film.
- Native GLB reimport and five positive manifold display cylinders validated;
  max relative volume error .000714 (96-sided cylinder tessellation).
- `validation.json` combines readback, pixel, decoded stream, mobile and mesh
  validation. To reproduce supplementary checks (same loopback server):
  `node browser_checks.cjs; python3.12 pixels.py; sh encode.sh; python3.12 verify_delivery.py`.
