# Matter Engine: mesoscopic crystal growth and optical witness

22 December 2026. Independent, local-only experiment. No Portfolio or
Documentary Engine integration. No payment or hosted CI.

## Question and scientific basis

Can one conservatively solved local growth rule produce qualitatively
different crystal habits without drawing a snowflake or using a fixed
SDF? The 3D mesoscopic model in Gravner & Griffeath, *Phys. Rev. E*
79, 011601 (2009), https://doi.org/10.1103/PhysRevE.79.011601, gives
a split diffusion operator on stacked triangular lattices, followed
by accumulation, irreversible attachment and boundary melting. Author
PDF: https://www.math.ucdavis.edu/static/research/infovault/gravner/Phy_Rev_E-79-2009.pdf .
Implementation independently authored; no author code copied.

State per cell: vapor mass d, boundary/ice mass b, attached flag a.
All cells initially contain rho except a 19-cell hexagonal seed.
Horizontal weights 1/7 across 6 neighbors and self; vertical weights
3/14 for each vertical neighbor and 4/7 for self. Both operations
are symmetric stochastic matrices on unattached sites because a
cell facing an attached neighbor reflects that weight back to itself.
The outer box is periodic in all axes. Freeze transfers (1-kappa)d
to b; attach if b>=beta or the paper's automatic concavity-fill rule;
otherwise melt mu*b into d. The mask is read-only until the update
is completed, independent of thread order. All transfers conserve
d+b, and attached cells cannot reverse. We used a bounded domain,
no drift/noise, not a simulation of absolute temperature, pressure,
sublimation, or molecular kinetics. The attached mass per cell is
nonuniform in this model, so geometric volume is a different measure
from modeled mass.

## Evidence and interpretation

Mode 0 (mu10=mu20=.005) vs mode 1 (.010) vary ONLY this horizontal
surface-layer melting parameter. Same rho .14, seed, beta, kappa,
box 181x181x31. At first axial radius 75: 4057 vs 5083 steps. The
higher-melt crystal is less branched (projected normalized perimeter
index P²/(4πA) 25.07 -> 9.95, actual area and perimeter logged).
Layer count 3 versus 5; cell count 30,555 versus 46,445.
This is one deterministic numerical experiment, not a measured law
for real atmospheric ice. Mode 3 varies several parameters, a
non-controlled exploratory thin plate. Mode 4 uses a distinct
column-favoring parameter choice from the source paper: rho .1,
beta01=1, beta10=beta20=2, beta11=beta21=beta30=.5, beta31=1,
kappa=.1, mu=.01. Domain 101x101x51. At 2800 steps it has 6513 cells,
radius 7, height 47 lattice layers. Center occupied at z=0; center
unoccupied at z=10,15,20,21,22,23; the ends are genuinely hollow,
not carved in a postprocess. Wider 241x241x31 box (same cell size)
at radius 75 has 96.29% 3D cell-set and 96.18% projection Jaccard
overlap with mode 0. This is finite reservoir sensitivity, not
resolution convergence.

Mass drift across the main runs below 1.5e-11 relative; nonnegative
and increasing attached ice across logged states, exact deterministic
small-case replay. Seven numerical properties and four mesh fixtures
tested. Mesh constructed as exact union of exposed regular hex-prism
faces with shared integer corner keys; no interior faces; all sampled
endpoint edges have multiplicity 2, geometric signed volume agrees
with count*sqrt(3)/2 within 9e-13 relative. Actual growth data preserves
cell attachment step. Optics visualization may apply a 0.075 cell
micro-bevel to the mesh (not used by solver or volume measurement).

## Optics / visual checks

Cycles first test using OIDN failed because build has no denoiser.
96-spp native Cycles stills were noisy and light washed out the faces.
Clear low-angle illumination alone left the plate almost invisible.
Tested an independent bounded deterministic triangle BVH tracer
with exact unpolarized Fresnel, Snell, total internal reflection,
spectral RGB Beer–Lambert absorption and analytical studio panels.
Frost is an explicitly approximate 7.5% energy mix of remaining
transmission into diffuse surface irradiance, not a measured ice
scattering model. Finite bounce depth, throughput cutoff, no
diffraction, no true caustic solve or roughness integrals. Medium
orientation verified against face winding at intersections; tiny
inside rays without hits and initial medium mismatches tracked,
not suppressed from reporting. This is a candidate preview tracer,
not a replacement for Cycles or general Matter renderer. Separate
lighting experiment shows more subtle charcoal/cyan clear optics
but plate still relatively flat; genuine column relief and hollow
ends are more compelling.
 
Native growth movies: each actual 48 decoded frames, 24 fps, 2.000s,
fixed camera, no video interpolation. Distinct attachment counts:
48 both plate variants, 34 column (14 equal-count intervals really
had no new attachments; compression hashes differ but don't imply
new solved geometry). At each frame the exact birth mask is
reconstructed, optionally beveled for optics. Different total
simulated step ranges are normalized for display, no comparison of
physical seconds. Captures from decoded clips inspected: branching
emerges only late in low-melt plate, high-melt plate has smooth
faceted lobes; column starts at seed, elongates and develops hollow
ends. Remains coarse mesoscopic relief, not photomicrograph-quality.
No GPU/interactive FPS claim. No integration until better material
fidelity and target real GPU validation.

## Reproduce

Linux G++ C++20 with OpenMP, Python 3 + NumPy/Pillow, Blender 4.3.2
CPU, FFmpeg. No package installation. From a clean directory:
`bash reproduce.sh`. Actual outputs and metrics in accompanying
private Library archive. For the small checks only:
`g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror tests.cpp -o tests && ./tests`;
`python mesh.py`; `g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror optics_test.cpp -o optics_test && ./optics_test`.

The same 640² column with sub-cell bevel rendered in Cycles at 128
spp, 44.593 s measured render time (no denoiser available). Deterministic
studio witness at 640², 9 regular subpixel samples: 5.18 s including
BVH build/output, peak child RSS 8192 KiB. Different lighting and
transport; the speed ratio is not an equal-fidelity benchmark. The
deterministic result has no Monte Carlo grain, but remains a simplified
optical model. The source review and test verify Fresnel normal incidence,
reciprocity, Snell and TIR; medium mismatches in full sequence were below
0.007%, inside no-hit below 0.005%. These failure rates are not zero.
The larger-domain run maximum mass error 4.72e-11. The pure growth
phase model does not permit sublimation: do not reverse the animation
and call it a physical sublimation simulation.

Two private exact-boundary GLBs exported with actual material IOR 1.31
and KHR_materials_transmission, Y-up glTF after Blender conversion.
Column 13,004 tris, 415,816 bytes; branching plate 103,412 tris,
3,094,776 bytes. Both reimport in Blender with cell-count attributes,
triangle counts and IOR/transmission preserved. Not a Khronos validator
or portfolio performance test. These are possible offline assets.
 
A physically plausible interference-color bonus was considered but
rejected: ice Ih has weak visible birefringence around 0.0014 at
the sodium D line (see primary experiment
https://www.jstage.jst.go.jp/article/jpsj1946/52/8/52_8_2947/_article/-char/en
and https://doi.org/10.1029/2007JD009744 for optical constants).
The source paper's approximately micrometer mesoscopic unit gives a
thin plate of only a few micrometers and correspondingly small phase
retardance even between crossed polarizers. Do not invent vivid
rainbow ice by scaling optical phase arbitrarily; our length unit
here is uncalibrated and displayed magnified.

A 3.5s H/V comparison combines the three 48-state 2s traces and a
1.5s explicit endpoint hold. This is a silent technical lab witness,
not an audiovisual documentary/master. No consumer changes.
