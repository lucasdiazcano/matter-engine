# Thermal sculpting: conservative solid/liquid Stefan experiment

Question: can a moving shape be generated from heat transport and latent heat rather than blending a predetermined liquid and solid geometry? This is a local laboratory witness, not the portfolio hero or a complete model of ice in water.

## Model
The dimensionless cube has unit side and initially zero temperature and enthalpy (solid at melting temperature). With heat capacity and conductivity scaled to 1, latent heat L, density fixed, H=T+Lf. Constitutive inversion:
- H<0: T=H, f=0;
- 0<=H<=L: T=0, f=H/L;
- H>L: T=H-L, f=1.
The PDE is dH/dt = Laplacian(T). There is no hydrodynamics, volume change, buoyancy, radiation, nucleation, or calibrated seconds. Equal conductivity/capacity and density are deliberate simplifications. The cube confines both phases; the glass cage conveys the fixed domain, not a free surface.

A cell-centered finite-volume update adds a face flux to one cell and subtracts it from the other. For Dirichlet walls the center-to-wall distance is dx/2; insulated faces send zero flux. The explicit bound accounts for two interior neighbors in each axis or one interior and a twice-weighted Dirichlet face. T(H) is monotone and 1-Lipschitz. A step bound of 0.9 dx²/(3d) is used. Net injected energy is the actual boundary flux sum at the same step, compared to the integral of H minus initial energy; no renormalization or clipping of H occurs. Clipping only decodes phase fraction.

Uniform heating sets all six wall temperatures to 1. Localized heating has a smooth hot spot on +z, another on +x, and weak heating on -y; the other three faces are insulated. These are prescribed wall temperatures, not an external heater simulation. Both use L=2, N=48. The shown time ranges differ (0–0.151 / 0–0.31) and are displayed explicitly; an identical-time comparison is available in geometry.json.

## Independent checks
For a one-phase semi-infinite Stefan slab with T_wall=1, T_initial=T_m=0, s(t)=2 lambda sqrt(t), where lambda exp(lambda²) erf(lambda)=St/sqrt(pi), St=1/L. The integral of liquid fraction estimates the front length. The finite calculation is unit length with insulated far wall and its front stays below 0.36 by t=.08. At 512 cells, absolute front errors are 4.90e-6 (L=1) and 8.05e-6 (L=4), versus 2.91e-4 and 3.19e-4 at 64 cells. Heat equation without latent heat is independently verified against erfc; a deliberately naive temperature threshold T>0.1 with L=0 estimates 0.6602 at t=.08 vs the L=4 true front 0.19238. This is a negative control, not a competing physical front estimator.

Localized melting at identical t=.28, N=24/40/64: f=0.7482396 / 0.7483861 / 0.7484312, last difference 4.51e-5. Maximum integrated-energy residual in these convergence cases <1.2e-14 and in 48³ snapshots <4.2e-14. Energy is conserved for the numerical model, not an assertion of real melting accuracy. No GPU performance claim.

## Visualization and rejected candidates
The interface is extracted from a 50% melt-fraction contour using VTK Flying Edges, with an exterior pad f=1 to cap contact at the fixed vessel. Native voxel-scale contour ridges became false bright bands under specular light. The first opaque render resembled plastic; the second, sigma=.60 cell display smoothing and transmission=.52, still showed bright periodic ridges. The third uses sigma=1.05 cell Gaussian display-only smoothing, transmission=.43, roughness=.31, clearcoat=.40, roughness=.23. It substantially reduces grid-scale glare but remains an illustrative translucent material, not photographic ice. The field and thermal sections are unchanged. At 10 sampled frames the absolute mesh volume change relative to raw (fraction of full domain) is at most .004441, including small late-stage loss. In particular, tiny remaining solid at t=.151 is below display resolution; numerical melt fraction (99.9928%) remains authoritative. At t=.145 solid occupies .00105 of the domain but smoothed geometry .00061. Keep raw extract(f,0) where this bias is unacceptable. The render does not pretend to show microstructure, actual ice refractive scattering, or resolved liquid motion. Surface optics are visual approximations.

The thermal section is the actual plane y=middle, with fixed colors: pale ice, water at zero blue, warmer water toward amber. Magnified from a 48² grid, bicubic display; no fabricated resolution. H/V independent browser renders; the first three seconds show both 3D cases plus inset, the next three replay actual thermal sections, explicitly labelled. No voice or music: numerical laboratory witness, not documentary.

Sources (primary literature):
- V. R. Voller, M. Cross, N. C. Markatos, An enthalpy method for convection/diffusion phase change (1987), https://doi.org/10.1002/nme.1620240119.
- V. R. Voller and M. Cross, Accurate solutions of moving boundary problems using the enthalpy method (1981), https://doi.org/10.1016/0017-9310(81)90062-4.
- One-phase benchmark described in https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/constrained-melting-of-spherically-encapsulated-phasechange-materials-with-natural-convection/3C9BC889EF0D3E934A028F21995448BF (benchmark only; natural convection not implemented).

## Reproduce
Python 3.12 with NumPy, SciPy, VTK, Pillow; FFmpeg; Node 24. No external inference, GPU, hosted CI or charges. From this directory:
- OPENBLAS_NUM_THREADS=1 python3.12 -m unittest -v test_solver
- OPENBLAS_NUM_THREADS=1 python3.12 validate.py
- OPENBLAS_NUM_THREADS=1 python3.12 generate.py
- OPENBLAS_NUM_THREADS=1 python3.12 geometric_check.py
- sh browser/setup.sh (downloads pinned public dependencies only); run python3.12 -m http.server 8793 --bind 127.0.0.1.
- Open /web/ at that local address; inspect, pause, rotate, reset.
- In browser directory: node ui.cjs; node capture.cjs final. In this directory: python3.12 compose.py H; python3.12 compose.py V.
- All outputs and npm vendor files ignored; evidence JSON and source versioned.

Integration decision: private experimental branch only. No portfolio or Documentary Engine updates. Target GPU and high visual-fidelity benchmark remain unverified. Next step for thermodynamics: coupling temperature and phase to incompressible advection with conservative energy transfer, then independent Stefan/convection benchmarks before trying a real free surface.

### Security maintenance (2026-12-23)
The optional VTK pin is now 9.5.1 to resolve the known 9.3.1 advisories
PYSEC-2025-224, PYSEC-2025-225 and PYSEC-2025-226. Existing published
experimental measurements remain labeled with their original environment;
new local extraction compatibility was checked with the updated pin.
Only synthetic fields generated by these scripts are supported. Do not
load untrusted external meshes or image files.
