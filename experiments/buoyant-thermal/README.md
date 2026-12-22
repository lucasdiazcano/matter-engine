# Buoyant thermal and rotation-dominated structures
22 December 2026. Standalone CPU research witness, no remote providers,
cost $0. No modifications to Matter Engine runtime/main, the portfolio,
or Documentary Engine.

## Physical question
Does a temperature-like scalar, coupled to incompressible momentum rather
than an imposed velocity field, rise from rest and form coherent rotations?
How much does viscosity affect lateral spreading and vorticity? Can we
expose the resulting three-dimensional structures without decorating a
cloud with invented particles or noise?

## Equations and boundary conditions
Dimensionless Boussinesq system in a periodic cube of side 2π:
- du/dt = P[u × curl(u) + B (q0+q1) ez] + ν ∇²u,
  div(u)=0. P is the Fourier Leray projector; zero velocity Fourier mode
  removed, equivalent to subtracting the uniform mean buoyancy acceleration
  (a mean-rest periodic reference frame, not a closed atmospheric box).
- dq_i/dt = -div(u q_i) + κ ∇²q_i. q0,q1 partition the initial thermal and
  share the same diffusivity. Their sum drives buoyancy, not their color.
  No injection after t=0, no time-varying density noise.
- Dealiased rotational nonlinear term via 2/3 truncation. Finite-volume
  face fluxes use MC-limited donor reconstruction and a matching conservative
  discrete projection (backward divergence/forward gradient).
- Coupled SSPRK2, two stage face-CFL bounds and explicit viscosity bound.
  Stable steps chosen from the declared maximum dt and bounds; no scalar
  clipping, source renormalization or pressure texture cheats. Float32
  integration, float64 aggregate checks.

Analytic initial conditions are deliberately seeded smooth temperature
parcels, with small fixed perturbations. This is a coarse, idealized dry
thermal model, not DNS of cumulus, a calibrated ink/air material or a
prediction of real atmospheric entrainment. No latent heat, condensation,
stratification, subgrid turbulence or real measured units.

## Numerical A/B and comparisons
Main seed 42, N=96³, B=2.2, κ=.0008, 61 actual states at common fixed model
times 0..2.8, maximum dt=.018. Only ν changed .006 → .032; both started
from exactly the same scalar arrays and zero velocity. The neutral run
changes only B to zero; no velocity or rise beyond float roundoff.

| Result at model time 2.8 | ν=.006 | ν=.032 |
|---|---:|---:|
| Rise of scalar centroid | 1.985113 | 1.980905 |
| Horizontal RMS radius | 1.310174 | 1.135625 |
| Enstrophy (½ mean curl speed²) | .566946 | .178735 |
| Kinetic energy | .039095 | .030437 |

Lower viscosity produced 15.37% larger horizontal RMS radius and 3.172 times
the enstrophy. These are model outputs, not material measurements.
The scalar weighted RMS radius is not a thermal control-volume entrainment
rate. The support proxy q>.1 is not an entrainment measurement either.

N72/96/112 sensitivity at the same times: coarse-vs-96 final scalar L1
difference 19.71%, refined-vs-96 5.80% (N112 also uses max dt=.012).
Refined radius changes +.2984%, centroid z absolute .00674. Separate
96³ dt=.009 max step: scalar L1 .1013%, radius −.00207%, centroid
difference .00008935. These bounds show bulk motion is stable in this
fixture, but detailed morphology remains grid dependent. Do not call it
converged turbulence. Across the main comparisons mass drift <5.47e-8
relative, spectral/face divergence bounded, min scalar 0, no material
wrap (edge mass <6.11e-9 in main/neutral), sampled kinetic energy budget
deviation <.027% of peak for forced runs. Budget is integrated by
trapezoid over output states, not exact at every integrator substep.
See metrics.json. No-force kinetic energy exactly zero.

Separate profile "billows": 53 nested, seed-fixed pockets and spatial
temperature variation at 112³, same governing PDE. Different initial
mass and shape, so not a controlled A/B with the five-parcel case.
Actual q and spectral velocity-gradient invariant at all 61 states.
Final rise 1.87764, horizontal RMS radius 1.13862. This was an attempt to
improve cloud character; the volume is still smoother than the portfolio
reference. Do not adopt the material on visual grounds.

## Optics and diagnostic representations
The offline C++ visualization integrates Beer–Lambert RGB-band extinction
from a sum of assigned pigment scattering and absorption coefficients,
single-scattering HG phase, separate axis-integrated column quantities for
four lights and a bounded low-energy ambient contribution. Illustrative
coefficients, not measured spectra or full multiple scattering. No
textures created per frame. The earlier gray/tinted volume was too neon;
neutral scattering too pastel; optical visibility threshold removed real
wisps, rejected. Final absorption/scattering coefficients produce a
readable volume but it is still visibly smooth/soft; not a visual quality
replacement for the approved cloud.

Schlieren-like mode uses straight-ray weak-deflection approximation:
n−n0 ∝ −(q0+q1) for a lighter positive thermal. Integrate the signed
transverse refractive-index-gradient proxy through the actual resolved
volume. A fixed color ramp for sign, plus an explicit linear grayscale
knife-edge transfer, are provided; these colors are false colors, not
emission spectra. No calibrated Gladstone-Dale constant, dimensional
density, optical path or full bent rays. A screen derivative of the
column was visibly banded; projected 2nd-order central gradients
smoothed but worsened analytic Gaussian error. Fourth-order centered
gradient on the 3D lattice, trilinear interpolation and straight-ray
quadrature preserve a smoother projected core. For N96 Gaussian σ=.42,
MAE screen .001977 vs D2 .004001 vs D4 .001786 and high-frequency residual
second-difference RMS .000006913 vs .000007160 vs .000003228.
For coarse N48 σ=.18, the direct screen derivative is more accurate
(.03733 vs D4 .04593); do not automatically select D4 for unresolved
features. All tested gradient signs agreed >99%, see optical metrics.

Q diagnostic: Q=½(||Ω||²−||S||²) = −½tr((∇u)²) for incompressible flow.
Extract fixed Q=2 from the actual spectral derivative via VTK Flying
Edges; color by local pigment ratio; independent Blender Cycles CPU
surface rendering. Q is a computed rotation-vs-strain invariant, not
the shape of a material surface, and the original Hunt criteria also
include pressure. No smoothing/decimation/decorative geometry.
55/61 frames contain an isosurface (the rest start at zero velocity);
all mesh edge multiplicities 2, max vertex level error .000292.
Nine near-degenerate triangles remain in intermediate states; no
consumer mesh certification. Final Q mesh 18,532 vertices / 37,120
triangles, no near-degenerate triangles by check, exported GLB with
vertex color and actually reimported into Blender with unchanged triangle
count and world bounds. It is a visualization asset only, not simulated
material geometry or a Khronos-validated asset.

## Reproduction
Use existing Python NumPy/SciPy/Pillow/VTK, C++20/OpenMP, Blender 4.3.2
CPU, FFmpeg 7.1.6. Bash reproduce.sh in a fresh directory. It does not
install packages or contact external sources. Local timing varies; runs
were in part concurrent, so no solver or renderer speedup claim.
Every video uses 61 actual sampled states at 24 fps, plus a 24-frame
explicit endpoint hold. Separate H/V layouts, a single common fixed
rectangular crop across all states and paired panels, no video
interpolation; silent engineering witnesses. All 510 decoded frames
checked for timestamp/count, per-pair native first 61 distinct,
motion measured across actual images. Representative actual H/V decoded
frames and sequences checked; not a human playback or user study.

## Primary sources and scope
- Lecoanet & Jeevanjee, *Entrainment in Resolved, Dry Thermals*, JAS (2019),
  https://doi.org/10.1175/JAS-D-18-0320.1 — buoyancy mechanism and
  Boussinesq equations. Their boundary conditions, resolution and thermal
  control-volume method are different; no claim to reproduce entrainment.
- Hunt, Wray & Moin (1988), *Eddies, streams, and convergence zones in
  turbulent flows*, https://ntrs.nasa.gov/citations/19890015184 — second
  velocity-gradient invariant, original criteria and limits.
- NASA, *Guidelines for Schlieren Systems at LaRC*,
  https://ntrs.nasa.gov/api/citations/20230010872/downloads/NASA_SP_20230010872.pdf
  (optical principle, density-gradient refraction); this is only a
  dimensionless synthetic contrast proxy.

## Release gate
Private, separate, reversible research branch. The result demonstrates
coupled physical dynamics and extractable 3D diagnostics, not museum
cloud quality or real GPU performance. No modification to the existing
runtime or consumer projects. Next separate step: compare a materially
advected high-resolution scalar on the same buoyant flow or benchmark a
different material; validate target GPU only when hardware is present.
