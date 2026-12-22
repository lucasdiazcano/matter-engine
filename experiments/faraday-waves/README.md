# Faraday waves: parametric instability and light transport

**Private experimental laboratory, 2026-12-22.** No consumer integration,
no alteration of the approved portfolio clouds, no external paid service.
This is a reduced gravity-capillary model of a vertical vibration, not a
three-dimensional Navier–Stokes or fully viscous Faraday-wave solver.

## Physics

The square basin has side 64 mm, depth 12 mm, density 1000 kg/m³, interfacial
tension 0.072 N/m, and illustrative effective kinematic viscosity 5×10⁻⁶
m²/s. The ideal impermeable-wall linear modes are
cos(mπx/L) cos(nπz/L) with nonnegative integers, excluding (0,0).
Each modal coefficient q (metres) obeys:

    k = π sqrt(m²+n²)/L
    ω² = (g k + σ k³/ρ) tanh(k H)
    γ ≈ 2ν k²
    q'' + 2γ q' + (ω² + a k tanh(k H) cos(Ωt)) q = 0

The displayed mode set is 80 modes, 0≤m,n≤8. The drive is 2ω for (5,6),
28.14249 Hz, and λ=16.38872 mm. Numerical Floquet monodromy integrates two
independent initial states per mode over one drive cycle, in state coordinates
(q,q'/ω). A negative real multiplier below −1 means subharmonic growth.
Liouville's determinant is exp(−2γT); compare the sampled RK4 monodromy against
that identity and 128/256/512-step refinements, and the time series against
independent DOP853. The quadratic unforced modal norm has the exact work
balance dE/dt = −a k tanh(k H) cos(Ωt) q q' − 2γ q'².
The signed spatial mean is zero by cosine orthogonality; this does not assert
nonlinear liquid volume conservation. The weak-viscosity bulk damping term
is only an approximation: wall and bottom boundary layers, contact lines,
nonlinear saturation and fully viscous stress conditions are absent.

At the selected mode, numerical threshold is about 1.35619 m/s² (leading-order
approximation 4γω/(k tanh(kH)) = 1.35611 m/s²). Both cases have exactly the
same deterministic initial displacement and velocity. Compare 0.68× and 2.5×
threshold. Stop the observed sequence before conservative steepness exceeds
0.14; do not extrapolate exponential growth indefinitely. The video first
shows 34 snapshots at integer **even** drive cycles, then 48 continuously
sampled frames at 1/240 physical seconds each, displayed at 24fps (10×
slow-motion). It does not pretend to play the 28Hz excitation at 24fps.

### Primary sources consulted 2026-12-22

- Krishna Kumar and Laurette S. Tuckerman, *Parametric instability of the
  interface between two fluids*, JFM 279 (1994), 49–68, DOI:
  https://doi.org/10.1017/S0022112094003812 . Official abstract and primary
  paper excerpt: full viscous hydrodynamic stability cannot in general be
  represented by a damped Mathieu equation. That limitation motivates the
  explicit reduced-model scope.
- Kumar, *Linear Theory of Faraday Instability in Viscous Liquids*, Proc. R.
  Soc. A 452 (1996), appendix A, ideal-fluid Mathieu/dispersion relation;
  primary PDF excerpt:
  https://cns.gatech.edu/~predrag/GTcourses/PHYS-4421-02/lautrup/kumar96.pdf#page=14 .
  Finite-depth tanh(kH) arises from impermeable bottom and potential-flow
  vertical modes. No claim of reproduction of their full viscous threshold.

## Optics: real ray mapping, approximate scene lighting

The surface uses a selectable genuine 64×64, 96×96 or 128×128-cell mesh (8,192, 18,432 or 32,768 surface triangles). The default 64-cell tier is selected by measured fidelity and work. All modes use
the computed q coefficients; the normal is the exact analytic gradient,
not a bump texture. A bounded Taylor polynomial with range reduction and
angle recurrence avoids the observed software GLSL sine/cosine errors;
actual transform feedback compares both position and normal with CPU
double precision.

The camera uses exact dielectric Fresnel and Snell at the water interface
(IOR 1.333); reflection rays intersect finite rectangular studio light panels,
and the transmitted ray meets the basin base or wall. The coloured absorption
coefficients (18,5,2 m⁻¹) are illustrative tint, not measured pure-water constants.
The optical refinement is separate from the numerical dynamics.

A top-down collimated light is refracted onto the bottom in a 256² RGBA32F
render target. For a ray at surface point x mapping to bottom point F(x),
irradiance obeys transmitted flux divided by |det DF|. First candidate used
fragment derivatives of interpolated source coordinates (inverse triangle
area); it was power-conservative but p95 local comparison missed the
predeclared 2.6% tolerance on dynamic frames. The final candidate differentiates
the analytic surface Hessian, unit normal, Snell vector, and intersection
length in the vertex shader, then interpolates the analytic irradiance in
projected triangles. It adds no new stochastic noise, texture input,
or CPU simulation. Independent CPU oracle inverts the continuous optical map
with Newton iteration and finite-difference derivatives at known pixel
centres; also compares integral power against triangle quadrature.

The guard certifies each displayed **continuous** orthogonal-light map on
the unit square. Writing s=grad h, c=(1+|s|²)^(-1/2), η=1/n, z=√((1−η²)c²+η²c⁴)−ηc²,
and a=z/(η+z), F=x+(d+h)a(s)s. Bound |h|, |grad h| and Hessian norm by
weighted sums of absolute modal coefficients H0, S, H2. Because
a≤1−η and the derivative of a is bounded over c²∈[1/(1+S²),1],
||DF−I|| ≤ S²(1−η)+(d+H0) bound(D[a(s)s]) H2.
If this is less than one, F is an injective Lipschitz perturbation of
identity on the convex domain. Wall normal slope vanishes; the bottom
mapping stays in the closed square. The browser refuses uncertified data;
the certificate is for each supplied sample, not interpolated unspecified
states. The separate CPU mesh check tests actual triangle orientation.
The inset false colour visualizes relative **green channel** bottom irradiance
on the same fixed 0.80–1.08 range in both cases. The visible water remains
dielectric; the inset is diagnostic. No optical folding, caustic singularity,
spectral measurement or arbitrary lighting solver claim.

## Reproduce locally

Tested Python 3.12, NumPy 2.3.5, SciPy 1.17.0, Pillow 13.0.0; local FFmpeg,
Chromium 158 software ANGLE/SwiftShader, Playwright. No remote runtime model,
account or paid provider. To run the local interactive lab with existing
dependencies:

    python3.12 faraday.py state.json
    OPENBLAS_NUM_THREADS=1 python3.12 -m unittest -v test_faraday
    python3.12 -m http.server 8782 --bind 127.0.0.1

Open http://127.0.0.1:8782/ . The bundled evidence archive already contains
state.json. Use Play/Pause, frame seek, below/above threshold, dielectric/elevation,
and the refracted-light/map toggles. Prefers-reduced-motion starts paused.
The renderer requires WebGL2 + EXT_color_buffer_float and fails explicitly
otherwise. No GPU performance claim.

To reproduce the capture with local Playwright and Sparticuz Chromium modules,
set PLAYWRIGHT_MODULE and CHROMIUM_MODULE to their module paths if they are
not resolved by Node, then run "bash run.sh /absolute/output".
Two native independent H/V captures, postencode readback, Floquet-map scan, and acceptance
measurements are written to this local directory. The optical benchmark
script can run while the same loopback server is serving the app. Use local
dependencies only; no hosted CI. See RESULTS.json for measured outcomes.

The stage uses analytic rounded bevels with reflective softboxes and a
low-cost approximate contact-shadow proxy. The separate native Cycles
candidate renders exactly the selected modal heights, with a different
scene-lighting pipeline and illustrative absorption; preserve its overexposed
white highlights and visible noise as a rejected alternative, not a
pixel-matched validation of the real-time material. The interactive orbit
uses pointer drag or keyboard arrows; reset returns to the witness camera.
The optical guard recomputes its bound from each actual supplied q vector,
not just the recorded JSON bound. This is a small per-frame verification,
not a CPU fluid simulation. Browser float texture filtering is enabled
where supported, otherwise nearest filtering is used for presentation.

The selected-mode Floquet map evaluates 81 frequency ratios × 91 forcing
accelerations independently (7,371 cells), compares 128/256 steps and 8
scalar monodromy points, and draws an explicitly interpolated zero-growth
contour. It is not an experimental stability diagram or a map for all modes.

## Verified results and selection

Both cases start at 3.257 µm RMS. The below-threshold case ends at
0.986 µm; the above-threshold case reaches 93.902 µm at 2.545 s physical time,
a 95× separation. The unstable selected-mode multiplier is negative and
has magnitude 1.0814 per drive cycle. This is a model result, not an
experimental measurement.

At matched 128-cell resolution, the analytic optical differential reduced
the worst p95 local error from 3.693% to 0.03093% (~119×), measured from
actual GPU readback against the independent continuous inverse. A 64-cell
surface retains p95 error below 0.123%, max below 0.220%, and matched image
MAE 0.051/255; 96 and 128 remain available for increased precision. The
selected final stage uses four draws, 19,327 total triangles (versus 68,479
at 128 cells); 75% fewer liquid/caustic triangles. Matched software draw +
finish + readback + hash, 20 warmed samples per layout: medians 67.2 ms
versus 193.7/184.7 ms at 128. Hardware GPU not tested.

The conservative optical Lipschitz bounds are ≤0.153 for every displayed
snapshot; invalid/tampered modal inputs are refused. Three actual selected
GPU geometry/flux snapshots were checked against CPU double-precision
oracles, with 676 independent bottom-pixel locations per snapshot. The
fixed-range irradiance inset is a diagnostic; the actual water does not
emit those colours. Both final H/V cuts contain 82 unique native and decoded
frames each, exact 24 fps; no frame interpolation. Native decoded contacts
reviewed. The portable package copy was served locally, tested with pointer
orbit/reset, time-based playback, pause, reduced motion, mobile resize,
tampered modal refusal and no external network requests; its final H/V
native RGB pixels are bit-identical to the rendered source.

See RESULTS.json for exact measurements. The nine unit tests and native
software renderer validation passed. The 7,371-point stability scan has
eight scalar-oracle checks and 128/256-step refinement. No public deploy,
main merge, consumer integration, real GPU certification, or external spend.
