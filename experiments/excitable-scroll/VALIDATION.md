# Validation — 22 Dec 2026

Private offline VM Linux CPU, g++ OpenMP, Python NumPy/SciPy/VTK/Pillow,
Blender 4.3.2 CPU, FFmpeg. No target GPU, Mac, web renderer, physical
sample or biological validation. All figures below are dimensionless
unless a time measurement is explicitly in wall seconds.

## Outcome 1: one initial twist persists, two quench in this model

All tested main double-integration snapshots stayed in [0,1]: min u/v 0/0,
max 1/0.999999985. A broken planar front at N=128 forms a rotating spiral
while matched diffusion-only control smooths the starting front and
reaction-only has no repeated propagating peaks. The spatial probes at
seven fixed locations after t≥5 report median observed peak intervals:
planar 5.6 (range 5.4–5.8), N=160 planar 5.6 (5.2–5.8), coarse N=96
5.8 (5.6–6.0), one-twist 96³ 5.4 (5.2–5.8). The original fixed-position
temporal Fourier fit had >1 radian residual and was rejected; peak timings
are local observations with 0.2 time-unit sampling, not a precise period
estimate or proof of rigid rotation.

| Run | Fraction u>.5 at t=18 | Sections with one winding core | u max at t=18 |
| --- | ---: | ---: | ---: |
| 96³, one initial turn | 11.2901% | 96/96 | 0.999108 |
| 80³, one turn | 12.1609% | 80/80 | 0.999228 |
| 112³, one turn | 11.0673% | 112/112 | 0.999152 |
| 144³, one turn | 10.9445% | 144/144 | 0.999188 |
| 96³, half time step, one turn | 11.2883% | 96/96 | 0.999113 |
| 19-point 96³ one turn | 12.4611% | 96/96 | 0.999462 |
| 19-point 144³ one turn | 11.0841% | 144/144 | 0.999195 |
| 96³, two initial turns | 0 | 0 | 1.76e−37 |
| 112³, two turns | 0 | 0 | 1.31e−37 |
| 96³ half step, two turns | 0 | 0 | 1.75e−37 |
| 19-point 96³ two turns | 0 | 0 | 1.83e−37 |

The initial excited fraction is about 25% for both twists. The 96³
two-turn run first stays below u_max=.05 at observed t=2.4; sparse
refinement/half-step/isotropic controls confirm extinction by observed t=4.
The 19-point and refined 7-point outcomes agree qualitatively. This
is a result for these parameters, geometry, sampling and initial
conditions; not a universal twist threshold or stability theorem.

The fixed-center first Fourier harmonic along z has winding +1 in most
sustained one-turn runs; on 144³ 7-point it falls below the amplitude
gate (0.000234, rejected). Independent rings centered on the unique
plaquette core, at radii 4,7,10, yield +1 across all seven one-turn
runs above with minimum amplitude ≥0.0386 (over all selected radii/runs).
No winding is invented after extinction. The core is a phase diagnostic
around (u=.5, v=a/2−b), not a literal thread in the medium. Diffusion-only
can retain a mathematical plaquette charge due to the frozen initial
recovery variable; it has no repeated propagating excitation peaks.

## Outcome 2: numerical quality, limits and costs

Eight independent tests pass on the final 7-point float64 build and
eight on the 19-point build (equilibrium, homogeneous ODE, diffusion
eigenmode, z-invariance, charge, known winding, invalid dt, passive
control). The early high-output cap also rejects 192³ before writing.
Compiler -Wall -Wextra -Werror, Python syntax, shell syntax passed.
Final code reproduces tested planar and disk output arrays exactly.
The original float32 build failed homogeneous accuracy and diffusion
mean tolerance; default float64 fixed both. See README/metrics for
the independent precision series (not an arbitrary visual tweak).

Same 96³ geometry, halving dt: final unaligned u relative L1 0.2448%.
Spatial amplitude/phase is **not converged**: 112 vs 96 at t=2 raw
relative L1 5.78%, t=18 72.05%; 144 vs 96 t=18 136.34%. Permitting a
periodic integer z translation solely for analysis lowers respective
late errors to 41.30% and 65.00%; raw fields are not modified. For
19-point 96 vs 144 late raw error 185.50%, aligned 100.11%.
Thus the alternative isotropic stencil is not approved as a more
accurate scroll trajectory at this budget; winding and extinction
are robust qualitative checks, not DNS or field convergence. Future
work should refine space/time together and compare wave-speed
dispersion or validated higher-order bounded methods.

### Round disk fixture, independent of scroll scene

Actual outer u=.5 crossing sampled at 720 angles with linear radial
root interpolation, at t=2. Residual is about each candidate's own
mean radius, not an arbitrary fitted circle. No spatial exaggeration
in the field display, residual plot separately uses fixed scale.

| N×N | 7-point mean radius / angular σ | 19-point mean radius / angular σ | σ reduction |
| --- | ---: | ---: | ---: |
| 48² | 8.49918 / 0.14071 | 8.17364 / 0.06149 | 56.30% |
| 64² | 9.04204 / 0.12817 | 8.83562 / 0.02433 | 81.02% |
| 96² | 9.53124 / 0.06948 | 9.41587 / 0.01130 | 83.74% |
| 128² | 9.70738 / 0.03873 | 9.64055 / 0.00409 | 89.44% |
| 192² held-out | 9.82692 / 0.01706 | 9.79727 / 0.00102 | 93.99% |

The 19-point stencil reduces preferred direction but has a somewhat
smaller radius than the axial stencil at equal resolution, and coarse
mean propagation speed still differs from the 192² numerical results.
The 192² reference is not exact continuum truth. On 64³, 667 equal
SSPRK2 substeps / 2 model units, six threads, identical 2 snapshots,
median of three measured local CPU runs (after one unmeasured warmup):
7-point .45753 s, 19-point .75546 s (+65.1%); same solver arrays
8,388,608 bytes. Not GPU FPS or production rendering performance.
The alternative is optional, not a default replacement.

## Outcome 3: actual audiovisual and asset witnesses

Four optical candidates: higher-opacity gold/blue volume looked like
smooth gel; lower opacity did not fully resolve the structure; mapping
positive activation-rate emission made the sheets visible. The final
type-4 transfer reduces scatter and exposes the actual wave front.
At three actual native states, .65h vs .35h integration step diff:
whole RGB MAE 0.0115/0.0200/0.0213 counts of 255, foreground
0.0557/0.0652/0.0621, max 2. These are numerical image similarities,
not calibration of optical coefficients. The final exact renderer
replayed selected state t18 bit-identically.

Early twist comparison initially compressed the quench into about
half a second. A dense native output schedule produced 81 early
observations plus 65 original-clock late observations. All 26 common
states per twist exactly matched the untouched solver (float32
output arrays byte-identical). Frames are actual solves; the model
timeline is deliberately slower early, and display time is labelled.

Actual u=.5 isosurface sequence: 91 nonempty single-turn meshes,
two-turn 11 nonempty then extinction. Max original scalar interpolation
error <4.72e−6; no edges with >2 incident triangles; 105 tiny
degenerate triangles in intermediate one-turn meshes, retained and
disclosed. Final open diagnostic surface 59,012 vertices / 115,498
triangles, 2,516 open boundary edges, no tiny degeneracy, 96 unique
core sections. Actual Blender 4.3.2 CPU reimport GLB 2,818,988 bytes:
same vertex and triangle counts, exact sorted world vertices/bounds,
byte vertex-color quantization max linear RGB error .004203, mean
.000997. Draco library unavailable, export is uncompressed; no Khronos
validator. Imported material retains vertex base colour but does not
retain all diagnostic shader emission/translucency links; no claim
of cross-engine visual parity.

Initial opaque Cycles sheet/markers looked like a fabric sculpture;
final slight diagnostic transparency and removal of floating markers
make overlapping sheet depth clearer. 91 actual 600² renders, 56
samples, no denoise (not a full HD master or GPU benchmark).
541.15 s summed logged render/save, 6.66 s median, reported Cycles
peak 70.37 MiB (not process RSS), concurrent local computations.

Independent 1280×720 / 720×1280 compositions:
- planar and mesh: 91 native observations each +24 explicit held frames;
- disk: 41 native observations +24 held;
- scroll comparison: 146 actual observations +24 held.

Eight actual MP4s, 930 decoded frames total at exact 24 fps, 738 native
picture observations and 192 disclosed holds. Every native sampled
picture distinct in each output; max sampled panel reconstruction error
2.008 RGB counts/255 across all. Visually inspected decoded contact
sheets through the action for both formats; not a direct subjective
full-speed playback or audio assessment. These are silent, scientific
engineering witnesses, not a finished documentary. Convergence and
visual quality do not meet a real target GPU or calibrated production
material standard. Keep this branch separate; do not replace portfolio
or Documentary Engine shaders.
