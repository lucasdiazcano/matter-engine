# Acoustic separation: Rayleigh-limit radiation force

22 December 2026 ART / 23 December UTC. Independent experiment; not a
replacement for the approved cloud renderer, not integrated into consumers.
Hypothesis: at equal radius and density, opposing compressibility contrast
produces opposite migration in an imposed ultrasound standing wave, without
inventing a moving force/particle animation.

## Model, assumptions and analytic witness

The primary derivation is Settnes & Bruus, Phys. Rev. E 85, 016327 (2012),
https://doi.org/10.1103/PhysRevE.85.016327, Eq. 50 and inviscid limit. The
sign-reversal mechanism is also studied in Akbarzadeh et al., JASA 157
1852–1861 (2025), https://doi.org/10.1121/10.0036148. These do not validate
this particular hypothetical material pair experimentally.

For peak pressure p_a cos(kx) cos(omega t), energy E=kappa_0 p_a²/4,
Phi=(1-kappa_p/kappa_0)/3 + (rho_p/rho_0-1)/(2rho_p/rho_0+1).
F=4*pi*a³*k*E*Phi*sin(2kx). Balancing by Stokes drag 6*pi*mu*a*dx/dt
gives dx/dt=v*sin(2kx), v=2*a²*k*E*Phi/(3mu). The potential is
U=2*pi*a³*E*Phi*cos(2kx), so dU/dt=-F²/(6*pi*mu*a) <=0.
Analytic solution tan(kx(t))=tan(kx(0))*exp(2*k*v*t) with correct
half-period branch, stable at stationary points, implemented using atan2
and exponentials with nonpositive exponents. Independent RK4 tracks it.
Positive contrast approaches zero pressure amplitude, negative approaches
maximal absolute pressure amplitude; the colors are editorial, not intrinsic.
The plates are illustrations of this stationary amplitude field, not walls.
A 1MHz oscillation cannot be sampled at 24fps; the time-averaged force is
what is depicted. The volume is an open observation region, not a channel
with wall conditions. Sphere radius is visually magnified 2.5x; exact
physical coordinates drive the centers, and short trails indicate recent
actual displacement.

SI constants in metrics.json. Hypothetical neutrally buoyant 8 μm-radius
spheres with compressibility ratios 0.4/1.6, Phi +/-0.2. Water-like medium
rho1000, c1500, mu0.001, p_a180kPa. ka=0.0335; viscous penetration depth/a
0.0705; translational particle Re at peak ~0.0021 (diameter convention),
Stokes relaxation rho_p*2*a²/(9mu) ~14.2 microseconds. Very dilute initial
volume fraction ~0.000327; transverse clearance >16 μm ensures centers
won't geometrically collide in this kinematic fixture. Local concentration
increases as sheets form: neglecting secondary radiation forces, streaming,
Brownian motion, wall hydrodynamics, and finite concentration is deliberate.
Do not extrapolate asymptotic focusing precision or separation yield to a
real apparatus. No resolved acoustic pressure PDE or gravity-driven change.

## Reproduce

Python 3.12 + NumPy, no network for simulation. From this directory:

    python3.12 -m unittest -v
    python3.12 benchmark.py

For viewer, install only pinned free public software (no hosted compute):

    npm install --ignore-scripts --no-audit --no-fund three@0.180.0 @sparticuz/chromium@158.0.0 playwright@1.62.1
    python3.12 -m http.server 8877 --bind 127.0.0.1
    # in another terminal:
    node capture.cjs

Open the loopback page or use ?capture for frame-locked capture. For
browser-test.cjs, run the same local server on port 8878. Browser test uses
software ANGLE/SwiftShader, not actual GPU benchmarks. Encode H/V from
separate camera compositions, 120 native frames at 24fps, 5s, no optical
interpolation. No audible soundtrack: ultrasonic excitation itself is not
audible. UI denotes physical model time (9.1s) vs video playback (5s).
Preview is a scientific lab witness, not photorealistic microscopy or a
finished portfolio exhibit. Negative pilot: smaller geometry, awkward
mobile timer wrapping, longer simulated duration causing visually idle
ending; adjusted framing, time range, text and actual motion trails.

The final fixture results are in metrics.json. Median distances initially
181.64/186.34 μm, finally 0.01248/0.01299 μm in the ideal model.
All 240 of 240 markers within 12 μm of their own target at 9.1 s, against
8 of 240 at start. Pressure-off control displacement exactly zero.
Halving pressure or particle radius independently gives 1/4 peak speed.
Independent RK4 30/60/120/240/480-step refinement over several nonzero
times yields fourth-order convergence; no potential increase. The final
ideal residuals are not a real-world spatial-resolution guarantee.
Eight deterministic tests. Regenerate frames.json with benchmark.py
and compare trajectory.sha256; generated trajectory is not committed.

Final render: 120 native frames per composition at 1920×1080 and
1080×1920, each 5s at 24fps. 120 distinct decoded picture hashes per
format and 120 distinct decoded geometry-only crop hashes per format.
Contact sheets checked from decoded videos. Browser replay tested pause,
seek and resume at 390×844 with no page errors or horizontal overflow.
Software Chromium capture medians (including synchronous PNG capture)
162.64ms horizontal and 164.96ms vertical, 26 draws/84,508 triangles.
These are explicitly not target-device GPU FPS. More detail in
render-summary.json and browser-test.log. No external spend.
