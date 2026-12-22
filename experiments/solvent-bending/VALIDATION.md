# 22 Dec 2026 measured validation

Private $0 local experiment. No portfolio, Documentary Engine or main
integration, no hosted CI. Actual sources, shaders and negative results
are reproducible, not claims of a complete gel simulator or GPU FPS.

## Solvent and mechanics

- Initially dry, single sealed face versus two wet faces, identical constant
  dimensionless diffusivity, 12% free strain coefficient, L/h=22 and W/h=5.
  One-sided exact-modal peak sampled at τ=.0852112043: reference curvature
  .1152138995, end-to-end tangent rotation 145.227944°. At τ2.4 it relaxes
  to .0004274423 (0.539°); uptake .997827292. Both wet: zero curvature
  exactly, uptake .999999999958. No time-keyframed bending.
- Minimum Jacobian .974534, axial-force residual 0, moment residual
  <1.74e−18 in chosen normalized energy model. 11 tests include flip
  symmetry, equilibrium, energy variation, independent first-moment
  quadrature and substituted boundary-flux integration.
- At matched test clocks τ≥.002, 128-cell BE max cell-mean error .018559
  with 9600 steps; selected candidate Rannacher .00075 max .008399 with
  3204 steps. Plain CN .003 overshot to 1.754811, rejected. Actual rendered
  cubic clock starts much earlier: the 128-cell Rannacher error reaches
  .179954 in first wet cell, mean error .001370 (one) / .002740 (both).
  Its actual flux ledger residual 8.39e−13 / 7.61e−13. At higher spatial
  resolutions, 512–2048-cell centered candidates overshot 1.03–1.09
  despite lower averaged error. Do not present those as validated.
- Rendering chose the analytical spectral series and exact analytical
  moments, not the unresolved discretization. Adaptive terms (max 2117),
  tighter cutoff comparison across all 144 display times per case
  max 1.94e−14 cell-average change, max 2.2e−15 mean change.
  Exact-series flux integral independently tested. 128 optical cell
  averages and linear reconstruction still limit sub-cell visual detail.

## Actual 3D and optics

- Software ANGLE Vulkan SwiftShader WebGL2. Six actual transform-feedback
  runs ×28,082 vertices; compare analytic positions and normalized normals.
  Matched native GLSL trig max position discrepancy .00183735 h,
  selected range-reduced polynomial max 1.58455e−6 h (~1160× reduction
  in this software witness), normal maximum <.000007 degrees.
  Native hardware precision untested; no assertion of universal speedup.
- Sharp rectangular glass first look appeared metallic/gray; rounded
  geometry and physical studio composition retained. Rounded-only
  iterative tracing was slow and some edge rays unresolved. Broad-face
  shortcut proves no fillet crossing if y or reference-depth stays in
  core along the whole analytical sharp chord. Remaining rounded
  intersections use bounded iterative SDF, approximate minimum step and
  bisection, not analytical certification of every single ray.
- Independent CPU Float64 numerical first-intersection and Snell oracle
  against actual encoded chord diagnostic: 960 H +720 V sampled
  interior rays, zero CPU-unresolved selected samples. Worst per-case p95
  absolute chord error .003715 h H / .002268 h V; worst individual
  .148298 h/.118704 h near some rounded/edge paths, disclosed.
  First-exit diagnostic maximum unresolved fraction .594% H/.342% V,
  not a full optical energy audit. Unresolved receives explicit
  reflection/scattering fallback; no hidden time interpolation.
  Diagnostic silhouette min margin 28 H,49 V pixels over sampled scenes.
- Actual native Cycles 4.3.2 CPU 900×650 at peak, maximum 96 adaptive
  samples, no denoiser: 71.4279s one-sided and 61.1643s symmetric.
  Transparent surfaces and floor shadows visible, but Monte Carlo
  noise obvious; rejected as polished material still. Do not confuse
  alternative shader's clean cutaway with true complete volume optics.
  Negative visual contact Optical-Lookdev-Iterations.jpg SHA256
  7106da19a0ea7e0dae251f4dd13a91b7773ac701bd0af9411d61db60cf4caa28
  retained privately.
- Actual local browser and extracted ZIP tested: reduced-motion pause,
  pause does not redraw unchanged 3D, seek, one/both toggle, material style,
  viewport resize, localhost-only requests. No device hardware,
  shared-renderer consumer integration or frame-pacing claim.

## Native H/V motion and delivery

576 actual WebGL material-panel captures (144 per boundary/layout).
144 unique source PNGs per asymmetric one-sided case. Symmetric material
panels have 121 unique PNGs per layout because late equilibrium becomes
visually constant; do not inject fake motion. The independent full
composition has 144/144 distinct decoded full frames per layout (actual
clock/text), exact decoded clock 24fps, 6.000s, H1920×1080 and V1080×1920.
One-sided decoded panes 144 unique each; symmetric decoded 143 H/142 V
due encoding context, not extra physical evolution. Maximum sampled
native-to-decoded RGB mean error 1.347/255. Actual decoded multi-time
contacts inspected: one-sided bending and relaxation, both-sided model
remains flat and extends, front changes from amber to cyan, graphs show
different solvent distributions. The control's stillness at equilibrium
is the model result. No narration, no video interpolation.

Median software WebGL draw + synchronous RGBA readback (includes the
studio pass): H one 1001.7ms, both 776.6ms, V one 932.7ms, both 889.0ms;
the software rendering is far too slow for default live hero, and no
physical GPU FPS claim. No changes to portfolio or Documentary Engine.
The selected browser geometry is a technical display, not a claim of
photorealistic hydrogel. Models remain independent.

Interactive ZIP (local only) final version SHA256
7c7d689e5700fc32c47bed68e94d1e984187b8955d3e6246c3db4ff4c533027c,
282,101 bytes, extracted executable assets checked byte-identical to
those tested; corrected README mathematical notation in final version.
The actual selected browser source, numerical experiments, CPU optical
oracle, optional Cycles still and reproducible capture/validation scripts
are in this branch. RESULTS.json retains actual scalar, ray, motion and
export metrics. No paid use or hosted CI.
