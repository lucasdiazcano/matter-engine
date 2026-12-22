# Resolved velocity / transported high-frequency pigment detail
This research witness now connects the actual Matter Engine periodic 24³
pressure/velocity solver to the artist-authored cellular density used in
advected-billow. It does not replace that solver or claim that every visible
fine-scale eddy was resolved. The initial two-pigment density is compacted
once (both visual candidates use exactly the same density). Its coarse
samples drive a small buoyancy term in the existing simulated velocity.
Fine detail is passive mass-density reconstruction, not a feedback from
the high-resolution field to pressure or viscosity.

## Derivation and tests
MAC face samples are positive-axis face velocities, divergence is the
backward difference. The initial localized flow is the matching backward
discrete curl of Gaussian vector potentials; interchanging the discrete
partial differences gives D·curl=0. The engine projects and advances it
for 72 steps at 30 simulation Hz. No per-frame artistic forcing is used
(vorticity=0); small buoyancy plus explicit velocity diffusion remain.
Pressure residual, kinetic velocity and coarse integrated pigment mass
are logged. The box is periodic and dimensionless.
To reconstruct a smoother velocity, apply the face half-cell phase shift
in the Fourier domain, drop ambiguous even Nyquist planes, and project
onto the exact continuous Fourier wavevector. This is a small deliberate
interpolation correction, not the original continuum dynamics. Upsample
periodic Fourier components. Test against exact trigonometric mode.
Backward midpoint characteristics are integrated in short blocks and
compose the unwrapped displacement via periodic cubic interpolation.
Do not interpolate wrapped absolute coordinates. Test uniform translation.
Sources: Bridson/Müller-Fischer MAC grids, SIGGRAPH course 2007,
https://www.cs.ubc.ca/~rbridson/fluidsimulation/fluids_notes.pdf ;
A Characteristic Mapping Method for the Three-Dimensional Incompressible
Euler Equations (2023), arXiv:2107.03504; Fluid Simulation on Neural Flow
Maps (2023), arXiv:2312.14635. These inspire the representation; this is
not their circulation-preserving or neural solver.
A previous broad field + repeated interpolation caused wraparound and
folds. Reject it: 32³ linear max mass drift 5.03%; 48³ cubic had fold
fraction .000732 at step 72. Localized discrete curl, compact initial
condition and short-block transport removed those defects in this test.
For a smooth invertible backward map X(x), the reconstructed mass density
is rho0(X(x))*det(dX/dx). This is a change-of-variables mass correction,
not proof of incompressibility or a conserved passive scalar value.
Reject if sampled Jacobian is nonpositive; report raw and corrected
drift. Fine derivative correction on 40³ interpolation reduced last
frame raw drift .894% /1.897% to +.057% /−.137%; map itself is still
approximate and determinant is not exactly one. A 56³ map improves raw
drift and derivatives: final raw .463% / .963%, RMS deviation central
grid determinant .00853, no sampled fold or boundary mass at all 13
checks. These are finite witnesses, not global diffeomorphism certification.

## Reproduce locally
Use repo's npm ci (esbuild + Playwright) and Python NumPy, SciPy, Pillow.
From this directory:
  python prepare.py --compact
  node export-velocity.mjs --localized
  python -m unittest test_transport -v
  python blockmap.py
  python corrected.py
  python export_maps.py
  MATTER_CHROMIUM_PATH=/path/to/chromium node browser-smooth.mjs
First commands use actual engine modules. Generated data local only.
Without --compact/--localized, prepare/export and transport.py reproduce
the rejected broad field with repeated interpolation. Do not run heavy
experiments simultaneously on constrained hardware.

Exported GPU witness: N=144 immutable RG8 density, M=56 local RGBA16F
displacement/Jacobian atlas, 25 samples at 10 simulation Hz. The browser
linearly interpolates between adjacent maps at display sample times and
does the actual volumetric raymarch, with identical camera and optical
function for prescribed-vs-resolved comparison. This is offline generated
dynamic state, NOT a recording of rendered images and NOT a live fluid
solver. Interpolation between stored maps is an approximation. Map alpha
contains a coarse determinant estimate, not the fine exact derivative;
measured max raw sample mass error .9651%, corrected .7547% (per-pigment
quantized samples), min alpha .8326 at end. Fine CPU correction is better
but not necessarily worth an extra GPU texture. Generated atlas is roughly
34 MiB for 2.4 seconds; keep in local cache, don't commit it. Coarse velocity
run was ~2.19s, max post-projection RMS divergence 8.38e-5, final 3.33e-5,
aggregate pigment drift -4.55e-9. The physical pressure grid has no visible
subgrid detail; authored detail is transported rather than synthesized by
turbulence equations.

Additional midpoint validation: python verify_atlas.py tests 24 interpolated
maps, max corrected per-channel density error .7262%, sampled min
Jacobian .83398; no negative Jacobian in that witness. This does not
prove the entire continuous interpolated trajectory is diffeomorphic.
Open experiments/velocity-detail/?live=1 after generating data. 1/2
choose prescribed/resolved flow, Space pause/play and R restart; default
fixed-time path supports deterministic browser tests. The display stops
at end rather than faking a periodic fluid loop.
WebGL software witness: 58 rendered frames per mode at 420², 24 fps output
over 2.4 s, all decoded frames unique, zero GL errors. On the software
browser, median synchronous draw+readback (and texture uploads) was ~503ms
prescribed vs ~965ms resolved map. These are not equal visual geometries
or a real GPU benchmark; this variant is slower here, no production
promotion. Live low-resolution control test passed after correcting a
negative rAF delta when restart arrived just before an already-queued
frame (clamp elapsed time >=0). The solver-derived curl is visually
coherent, but cost and fine turbulence still need real work.
