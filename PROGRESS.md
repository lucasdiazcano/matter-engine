# Progress

## 2026-12-22 · native laboratory checkpoint

- Started from the exact published 2026-12-21 tree (`9e51bab`). It
  referenced an app entry point that was not in the published tree.
  The earlier unpublished checkout was not available in the connected
  environments. Reconstructed the app from the tracked solver/renderer.
- Reproduced the unchanged solver in the native lab before altering it.
  Added pause, single step, reset and a pigment impulse. Both the app
  and a caller-owned renderer are tested with real Chromium/WebGL
  (software rendering, Linux, not a mobile or physical GPU benchmark).
- Replaced undamped Jacobi with matrix-free conjugate gradients on
  the periodic mean-zero pressure system. The signed projection is
  unchanged: with divergence `D` and forward gradient `G`,
  `A=-DG/n²` and `b=-Du/n²`. `A` is symmetric positive definite on
  zero-mean fields. A Nyquist checkerboard stalled under undamped
  Jacobi because the Jacobi iteration eigenvalue was −1. Weighted
  Jacobi corrects that mode but damps the smoothest modes more slowly
  at a fixed sweep budget. CG has a bounded iteration/time budget; the
  recomputed projected-velocity divergence is authoritative.
- Compared coincident step-24 frames in the lab: RMS divergence
  `1.02e-3 -> 1.58e-6` at 20³. No claim of photorealistic plume
  structure, exact conservation, or performance on the target GPU.
- Moved and rotated the volume in a host scene, then disposed it twice.
  The shared render target, viewport, sibling geometry and renderer
  remained in use. No portfolio or Documentary Engine change.

Reference: [Bridson and Müller-Fischer, SIGGRAPH fluid simulation
course (2007)](https://www.cs.ubc.ca/~rbridson/fluidsimulation/).

### CPU pressure witness

Node 24, equal cap of 32, fixed initial velocity fields. These are
recomputed RMS divergences, not the internal CG residual.

| Fixture | Undamped Jacobi | CG |
| --- | ---: | ---: |
| 24³ checkerboard | 4.800e−1 | 2.235e−8 |
| 24³ low sine | 3.074e−2 | 4.008e−8 |
| 23³ mixed | 2.976e−2 | 1.853e−7 |
| 24³ scripted ink, after 24 steps | 1.840e−3 | 1.100e−5 |

The last row measures two separately evolved trajectories. That
24-step CPU test was about 1.27 s on each implementation in this run.
The new scratch arrays increase solver allocation from 0.74 to 1.11
MiB at 24³; small synthetic modes converge quickly but there is no
end-to-end acceleration claim. WebGL is not included in those timings.

The separate curled-stream study changes the initial 3D pigment field
and prescribes a periodic zero-divergence initial swirl. It uses the
same projection and optics as the blob preset in the selector. This
is an authored initial condition, not a boundary-condition model of a
real nozzle or a claim about natural plume calibration.

## 2026-12-22 — conservative RGB transport and calibrated source

The pressure projection operates on oriented positive-face velocities.
For passive scalar q, use the same velocity with a periodic finite-volume
flux F(i,+a) = u(i,+a) q_upwind - D (q(j)-q(i))/dx, including limited
piecewise-linear face states (monotonized central slope). A paired flux
leaves i and enters j, independent of velocity divergence. SSPRK2 composes
two Euler stages. The CFL condition is derived from the upper bound
q_face <= 2 q_donor for nonnegative cell averages; require
h (2 n max(sum outgoing face velocities) + 6 D n²) <= 0.9.
This is a sufficient positivity bound, not a claimed optimal stability
condition. The alpha channel is recomputed as R+G+B. No normalization
or clipping compensates a leaking scalar.

Reference: Shu and Osher, JCP 77 (1988), DOI
10.1016/0021-9991(88)90177-5 (TVD Runge–Kutta);
LeVeque, Finite Volume Methods for Hyperbolic Problems, 2002,
https://www.clawpack.org/fvmhp_materials/ (limited finite-volume methods).

A normalized periodic Gaussian source deposits a defined integral per
simulation second, independent of grid resolution. Lab study "Continuous
ink sources" emits 0.004 per pigment per second for two seconds. This is a
prescribed scalar source in a periodic box; it does not solve a nozzle or
physically calibrate water viscosity, dimensions, or injection momentum.

Same initial curled streams, 72 steps at 30 simulation Hz, no further
source: median CPU whole-step loop time (3 trials), per-pigment maximum
absolute relative mass drift, and retained peak concentration ratios:

| grid | scheme | median ms / 72 | max mass drift | RGB peak ratios |
|---|---|---:|---:|---|
| 20³ | original | 2178 | 14.48% | .226/.169/.360 |
| 20³ | conservative | 1200 | 3.42e-8 | .396/.325/.509 |
| 28³ | original | 6053 | 13.90% | .286/.192/.432 |
| 28³ | conservative | 3504 | 1.72e-8 | .517/.399/.642 |

This is a Linux Node CPU witness, not an end-to-end FPS claim. The 20³
solver-owned typed arrays grew from 672,160 to 1,376,160 bytes.
The public constructor still defaults to the previous scheme for backward
compatibility; the lab starts on conservative, with a resettable A/B control.
12 unit tests, 2 Chromium software WebGL tests, and production build passed.
37 browser frames per candidate at every second simulation tick (0–72),
same camera/optics and simulation time, show improved hue separation but
still a soft, small volume. Do not claim real-fluid cinematic appearance.
The continuous source ends at aggregate mass 0.0160 in the lab. The
higher-resolution/rendering research stays separate.
A separate periodic sinusoid translated by uniform velocity with zero
physical diffusion compares the squared error against the exact shifted
wave: conservative transport passed the criterion error < 35% of the
linear semi-Lagrangian backtrace. Positive-field, multiple wraps, source
integral and projected-flow tests also pass.
