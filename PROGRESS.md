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
