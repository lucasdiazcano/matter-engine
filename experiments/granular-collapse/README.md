# Granular collapse: controlled friction witness

Independent local research experiment, not a portfolio effect or an integrated
Matter Engine material. 621 polydisperse spheres collapse under gravity
after a cylindrical confining wall disappears. The two candidates use the
same prepared initial state for each integrator step size. They differ only
in interparticle Coulomb friction (0.05 vs 0.65). Floor friction (0.55),
rolling resistance (0.06), restitution (0.24), radii and gravity are held fixed.
Layer colors track original height, not chemical composition or temperature.

## Physical model

Soft contacts use normal compression δ and a clipped spring-dashpot force
Fn = max(0, k δ − γ vn). Gamma is calibrated for the non-attractive
cutoff, rather than the usual analytic restitution formula for an unclipped
dashpot. Tangential displacement history is transported by projection onto
the current tangent plane, advanced with relative contact velocity including
spin, and capped by |Ft| ≤ μ Fn. Contact forces act at a common point with
equal and opposite moments; spheres also have rolling resistance. A k-d tree
finds nearby pairs. Semi-implicit Euler updates linear/angular velocities;
quaternions use per-step constant angular velocity. The prepared column is
settled with a gravity ramp and drag, then released without global drag.
Tangential history is reset identically at release for this controlled
experiment. This reset and the coarse spherical grains limit physical
interpretation.

References:
- Cundall & Strack (1979), DOI 10.1680/geot.1979.29.1.47 (discrete numerical model).
- [LAMMPS granular contact model](https://docs.lammps.org/stable/pair_gran.html)
  (Hooke/history model; this implementation is independent).
- Lube et al. (2004), DOI 10.1017/S0022112004009036; Lajeunesse et al. (2004),
  DOI 10.1063/1.1736611 (granular collapse). No experimental runout calibration
  or quantitative reproduction of those publications is claimed.

## Local reproduction

From this folder, with Python + NumPy + SciPy available:
```sh
python -m unittest -v test_contacts
python simulate.py
python pack.py
node witness.mjs --preview
node witness.mjs
```
The browser witness needs repository Three.js and Playwright Core, plus
either a local Chromium path in MATTER_CHROMIUM_PATH or the locally installed
@sparticuz/chromium package. Tested with Three.js 0.188.0, playwright-core
1.56.1 and @sparticuz/chromium 141.0.0 in software WebGL. It serves only
localhost and does not upload data. Alternatively serve the repository
root over localhost and open experiments/granular-collapse/?live=1.
1/2 selects friction, Space pauses, R restarts, M toggles macro and
drag rotates. The renderer interpolates the saved trajectories; it does
not simulate on the GPU. CPU setup is not a claim of interactive solver
performance. View geometry is slightly faceted for readability; the contact
shape is spherical. Derived binary data and witness PNGs are ignored.

## Validation and limitations

The first, overly soft configuration was rejected (settled overlap ~35%).
Increasing stiffness and calibrating normal damping corrected that failure.
The intermediate 120 µs integration step measured single-pair restitution
0.22418, exceeding the absolute error tolerance 0.012. Reducing the step
to 60 µs measured 0.23828, within 1% of 0.24. Tests also verify linear and
angular momentum of an oblique pair, spin transfer, tangent force cap,
and deterministic initial geometry. The final collapse comparison must
not be treated as a converged continuum or real granular specimen.

At t = 2.25 s, the refined run (60 µs) has 95th-percentile outer radii
2.758 and 1.881 respectively, a 31.8% reduction at greater friction.
The corresponding coarse run (120 µs) gives 2.770 and 1.955, a 29.4%
reduction. Height95 evolves to 0.0773 and 0.1505 in the finer run. Maximum
reported overlap fractions were 3.88% and 4.69%; maximum Coulomb violation
was 5.69e-14 in model force units. Residual kinetic energy remains nonzero:
this is a fixed-time comparison, not terminal runout. Exact trajectories
of a many-contact chaotic system are not certified by these two steps.
The model intentionally omits angular grain contact geometry, humidity,
cohesion, fracture, air entrainment and real-material calibration.
