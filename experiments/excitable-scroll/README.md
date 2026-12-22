# Excitable waves (private experimental witness)

A new computational material/phenomenon, distinct from passive dye, buoyant
gas, crystal growth, granular matter and fluid surfaces: a local excitation
and recovery process travels through an excitable medium. The broken front
can curl into a spiral, and a three-dimensional stack of differently oriented
fronts can form a scroll. **No prescriptive rotation** follows initialization.
All wave geometry, motion and extinction come from evolved state arrays.

This is the dimensionless two-field Barkley model, not calibrated
Belousov–Zhabotinsky chemistry, tissue electrophysiology, clinical evidence,
nor a physical solid object. Diagnostic colours and emission do not represent
measured chemistry. Do not install models, publish this experiment, or
integrate it into a consuming project based on this CPU witness.

## Model and numerical methods

u is a fast excitation variable and v a slower recovery variable:

    ∂u/∂t = D ∇²u + ε⁻¹ u(1-u)(u-(v+b)/a)
    ∂v/∂t = u-v

a=0.55, b=0.05, ε=0.02, D=1, dimensionless domain 40×40×40.
Cell centers, no-flux x/y boundary (mirror nearest cell), periodic z.
The initial broken front is smoothed over 0.36 units: u rises in one
quadrant; v is high (0.55) on the opposing half to create refractoriness.
Rotate this prescription by 2π k(z+1/2)/N_z during initialization for
integer twist k, not on every frame. k=0 with N_z=1 is the planar case.
The extra 2D disk fixture starts at u=.5(1−tanh((r−3)/.36)), v=0.
The diffusion-only control keeps the same initial u/v, evolves diffusion
of u but freezes v (no reaction); the reaction-only control sets D=0.

Second-order SSPRK2 takes explicit bounded stages. The 7-point face
Laplacian is computed as symmetric pairwise differences. For u,v in
[0,1], a sufficient monotonic timestep bound is

    dt [6D/h² + max(1,(1+b)/a)/ε] ≤ 0.90, dt ≤ 1.

This uses the six outgoing face weights and an upper bound on the cubic
reaction loss/gain; v Euler stages are convex combinations. SSPRK2
composes two such stages. No clipping or renormalization. It is a
sufficient invariant bound, not the optimal step size. Zero initial
state remains zero to machine arithmetic. The alternative isotropic
stencil below has a smaller sum of neighbour weights; retaining the
same conservative bound is intentional.

## Precision experiment (not just increasing grid size)

The first float32 integration failed a homogeneous reference test
despite visually reasonable scrolls. Near saturation the reaction
trajectory is sensitive to rounding; decreasing dt alone did not
improve the float32 error. The production candidate uses float64 u,v
and stage buffers; states are quantized to float32 **only on output**.
Separate compile macro BARKLEY_SINGLE retains the earlier numerical
precision option as a comparison, not a default. At dt=.003 the
single-precision reference error was 4.278e−4, versus 4.256e−5 in
double. At .00075 double fell to 2.084e−6; float32 remained 3.750e−4.
Do not infer that every 3D trajectory requires double; at the tested
96³ scroll's t=18, single vs double relative u L1 was 1.83e−6.
The boundary/homogeneous fixtures reveal the limitation that an
attractive field alone would miss.

## Directional anisotropy experiment

An axis-only stencil has leading error h²(∂xxxx+∂yyyy+∂zzzz)/12,
which depends on orientation. BARKLEY_ISOTROPIC uses a 19-point
nonnegative-neighbour stencil, adding edge-neighbours:

    L19 = [2 Σ(face neighbours − center)
            + Σ(edge neighbours − center)] / (6 h²)

with mirrored no-flux x/y and periodic z. Taylor expansion gives
∇² + h²∇⁴/12 + O(h⁴) on smooth fields away from boundaries, an
orientation-invariant leading truncation error; it is still
second-order, not fourth-order accurate. With z uniform this reduces
to the 9-point isotropic 2D stencil rather than the usual 5-point one.
The alternative has more samples per cell and no promise of lower
runtime or smaller scalar phase/radius error. Measure radial
nonuniformity on a disk wave at t=2 while holding source, step, domain
and resolution constant; independently measure mean radius (finite
resolution wave speed) and actual scroll propagation.

## Optical and geometry witnesses

The 3D volume renderer samples the actual fields by trilinear
interpolation and integrates Beer–Lambert extinction, top and side
axis optical depths and a simple scattering source. The final
visualization uses positive local reaction rate as an illustrative
emission coefficient, with a fixed exposure and no per-frame
normalization. It does not predict photons from a real chemical
reaction. Initial diffuse colour and two lower-opacity variants
looked like gel; an activation-rate visualization better distinguished
fronts. This is still soft at cell scale, not photorealistic smoke.
Use the physically distinct scroll material for comparison, not a
claim that it beats the portfolio cumulonimbus.

VTK Flying Edges extracts actual u=.5 level sets from numerical cell
centers, with v interpolated at each vertex. The diagnostic open
sheets are shaded in Blender CPU Cycles; color and slight translucency
encode recovery and permit overlap, not a physical material model.
Domain seams are intentionally open. No smoothing moves vertices;
smooth normals merely shade the numerical mesh. Final GLB is a single
fixed diagnostic state, not a mesh animation or watertight asset.
The two slices of the field help interpret the 3D level set.
The comparative volume render uses the same camera and transfer for
both twist cases. Early extinction occurs quickly; capture extra
**native** states at existing solver substeps in the first five
model-time units (BARKLEY_EARLY), then resume the original sample
density. All 26 shared early states must compare exactly with the
ordinary trajectory; no interpolation, optical morph or fabricated
motion. Time advances at a deliberately changing pace, labelled in
the proof.

## Sources (consulted 22 Dec 2026)

- Dwight Barkley, [A model for fast computer simulation of waves in excitable media](https://doi.org/10.1016/0167-2789(91)90194-E), Physica D 49 (1991), 61–70.
- D. Barkley, [Scholarpedia: Barkley model](https://www.scholarpedia.org/article/Barkley_model), author overview and parameter conventions.
- Margerit & Barkley, [Selection of Twisted Scroll Waves in Three-Dimensional Excitable Media](https://doi.org/10.1103/PhysRevLett.86.175), Phys. Rev. Lett. 86 (2001). This motivates 3D twist experiments; we do not reproduce their asymptotic solutions or assert a universal extinction threshold.
- [Resonance drifts of spiral waves on media of periodic excitability](https://pmc.ncbi.nlm.nih.gov/articles/PMC3625403/), methods specify the same a,b,ε but a different integration method and reported rotation period about 5.39. Our finite-domain period measurements are approximate local peak spacings, not an exact replication.
- Thampi et al., [Isotropic discrete Laplacian operators from lattice hydrodynamics](https://arxiv.org/abs/1202.3299), D2Q9/D3Q19 weights; Patra & Karttunen, [Stencils with isotropic discretization error](https://doi.org/10.1002/num.20129) (2006). Derivation uses Taylor expansion and nonnegative weights, not imported code.
- Shu & Osher, [Efficient implementation of essentially non-oscillatory shock-capturing schemes](https://doi.org/10.1016/0021-9991(88)90177-5) (1988), convex TVD Runge–Kutta construction.

## Reproduce

See PLAN.md (initial acceptance), VALIDATION.md (actual measurements), and
metrics.json (compact evidence). The full local script:

    bash reproduce.sh /absolute/new-output-directory

Requires installed C++20 compiler OpenMP, Python with NumPy/SciPy/Pillow/VTK,
Blender 4.3.2 and FFmpeg; no external provider or runtime network. Raw
state files are large: several GB and many native solved steps. It refuses a
nonempty destination. Only intermediate scratch data from the current run
are discarded after verified extraction; save outputs and validation before
the environment is recycled. The scripts are independent of the native lab
and do not alter the renderer contract or consumer repos.
