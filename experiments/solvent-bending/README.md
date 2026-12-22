# Solvent-driven bending: independent Matter Engine experiment

A free, thin solid gel can temporarily curve when one face is exposed to
solvent, and relax when the concentration becomes uniform. Compare one wet
face with both faces wet for the same reference strip, constant dimensionless
diffusivity and constitutive coefficient. Two distinct physical boundary
conditions, not keyframed curvature. This is a reduced one-way
diffusion/eigenstrain model, **not** a fully coupled finite-strain poroelastic
solver or a calibrated polymer. No gravity, contact, lateral diffusion,
nonlinear chemical potential, viscoelasticity, or concentration-dependent
diffusivity. Cross-section thickness is kept constant in the Euler–Bernoulli
kinematics; the model is an axial extension/bending approximation.

Primary motivation: [Diffusio-Mechanical Theory of Gel Bending Induced by Liquid Penetration](https://doi.org/10.1021/acs.macromol.2c01331) (2022; abstract describes a free gel bending, peaking, then recovering);
[Lucantonio, Nardinocchi and Teresi, Transient analysis of swelling-induced large deformations in polymer gels](https://www.sciencedirect.com/science/article/pii/S0022509612001548) (2013; abstract describes nonhomogeneous exposure and transient bending). These are qualitative precedents, not a quantitative validation of this reduced model.
[Tanaka & Fillmore (1979), Kinetics of swelling of gels](https://cir.nii.ac.jp/crid/1362262946215896448) motivates thickness-squared time scaling.

## Diffusion

Use dimensionless reference thickness \(z\in[0,1]\), Fourier time
\(\tau=D t/h^2\), reference thickness \(h\), and initially dry bulk
\(c(z,0)=0\). Solve \(\partial_\tau c=\partial_{zz}c\). Top wet
\(c(1,\tau)=1\); bottom either sealed \(\partial_z c(0,\tau)=0\), or
wet \(c(0,\tau)=1\). Dirichlet bath values are imposed instantaneously;
the initial corner incompatibility has an integrable boundary flux.

Conservative finite-volume cell-average discretization with boundary
half-cell flux \(2(1-c)/\Delta z\). Theta method tridiagonal system.
Backward Euler is monotone; plain Crank–Nicolson is stable in the
usual energy norm but not monotone for unresolved boundary layers.
Rannacher startup applies two implicit half-steps before centered evolution.
The actual comparisons include positivity failures: reject plain coarse CN
and higher-resolution CN transients that overshoot. Discrete uptake equals
time-integrated boundary flux to floating-point roundoff, no mass reset.

For these specific idealized boundary conditions there is an analytical
modal solution. Write deficit \(w=1-c\). For one face,
\[
w(z,\tau)=\sum_{j=0}^\infty \frac{2(-1)^j}{k_j}\cos(k_j z)e^{-k_j^2\tau},
\quad k_j=(j+\tfrac12)\pi.
\]
For both faces use \(k_j=(2j+1)\pi\), sine eigenfunctions and
coefficient \(4/k_j\). Integrate basis functions exactly over display cells.
The mean, first moment about midplane and second concentration moment
are derived analytically from eigenfunction integrals/orthogonality.
The first numerical preview had a cell-average error of 0.18 at the
very earliest sample (bulk uptake error small but subcell boundary layer
unresolved); subsequent high-resolution coarse-CN candidates overshot.
Choose the converged **modal solution** for rendered states, rather than
pretending the 128-cell numerical start-up is exact. Retain the
finite-volume solver as a tested alternative and negative witness.
Adaptive exponential cutoff, independently tighter cutoff checks, fine-cell
first-moment quadrature, and separate integration of boundary flux after
\(t=s^2\) substitution (removes initial \(t^{-1/2}\) singularity).
Display fields are 128 exact cell averages, linearly reconstructed for
optical sampling; sub-cell details are not spatially resolved by the shader.

## Free bending

Let \(Z=z-1/2\), prescribed local stress-free axial strain \(\beta c\)
with \(\beta=.12\). Minimize free beam elastic energy
\[
U=\frac{1}{2}\int_{-1/2}^{1/2}(\epsilon_0+\kappa Z-\beta c)^2\,dZ
\]
(normalized constant modulus). Force and moment equilibrium give
\(\epsilon_0=\beta\bar c\), \(\kappa=12\beta\int Zc\,dZ\).
Zero resultant axial force and bending moment; curvature sign reverses
when wet face reverses. Symmetric exposure gives exactly zero moment
and curvature in the analytical model. Spatial curvature is
\(\kappa/(1+\epsilon_0)\); reference tangent rotation is \(\kappa L\).
Small local strain, finite **geometric rotation** of a straight-strip
reference cross-section, not a finite-strain stress formulation.
For reference axial coordinate \(s\), transverse \(y\), reference thickness
\(Z\), map to
\[
x=\lambda\sin(\kappa s)/\kappa+Z\sin(\kappa s),\quad y=y,\quad
z=\lambda[\cos(\kappa s)-1]/\kappa+Z\cos(\kappa s),
\quad\lambda=1+\epsilon_0.
\]
Use stable sinc/half-angle limit for zero curvature. The Jacobian
\(\lambda+\kappa Z>0\); also require \(|\kappa|L<2\pi-.1\) to avoid
self-intersection of this single circular arc. No arbitrary keyframes.
\(L/h=22\), \(W/h=5\). Time display uses cubic sampling
\(\tau_i=2.4(i/143)^3\), not real-time dimensional motion; both cases
share the same declared Fourier clock.

## Optical and browser presentation

Actual static rest mesh with rounded transverse edges, animated by the
above analytical mapping in a WebGL2 vertex shader. A range-reduced
polynomial sinc/cos path replaces observed native-trig approximation error
in the software renderer. Actual transform feedback of position and normal
is checked against independent Float64 coordinates. No per-frame CPU
geometry simulation, only two scalar uniforms and 130 concentrations
(including boundary values) per material draw.

Front face is explicitly false-coloured (amber dry, cyan solvent-rich).
Other faces use dielectric Fresnel (IOR=1.34, illustrative), Snell refraction,
first exit of sharp-curved-box or rounded-cross-section geometry, then
four-point Gauss-Legendre Beer–Lambert integration along the chord.
Exact broad-face shortcut only when the whole sharp chord remains outside
the fillet zone (y linear or extreme reference depth obtained from radial
closest approach); otherwise bounded signed-distance tracing with
bracket refinement, an approximation with measured outliers/unresolved rays.
Up to four internal reflection paths with energy-throughput truncation.
Analytic studio floor and softboxes, approximate diffuse polymer scattering,
not calibrated absorption/scattering spectrum or a full multiple-scattering
model. Diagnostic first-exit output marks failures; shader colour fallback
does not pretend the ray was solved. CPU dense first-intersection and Snell
oracle compares sampled actual encoded WebGL chord lengths. Rounded
edge errors and fallback fraction reported, not hidden. One material draw
(55,584 triangles) and one background draw per pane. Native software Chromium
capture is not actual hardware FPS; no shared renderer/portfolio integration.

The optional native Cycles still uses the same modal geometry, dielectric
transmission, and volume absorption with a sampled illustrative
concentration ramp; not the same spectral coefficients or studio lighting.
It is a look-development comparison only, not the browser's real-time
renderer.

## Reproduce

Local Python/NumPy/SciPy, Node, Playwright and Chromium installed, FFmpeg,
Pillow. No hosted services, cost, networked models or deployment.
Optionally Blender 4.3.2 for the physically-based still.
`bash reproduce.sh NEW_OUTPUT_DIRECTORY`. Provide local CHROMIUM and
PLAYWRIGHT_PATH if not on default paths. The generated HTML can be served
locally from the generated lab directory using Python's http.server.
The output H/V is independent native composition of two material panels,
144 frames each at exact 24fps (6s), without sound (a technical witness).
