# Phononic transmission witness — isolated experiment

Two 96-site one-dimensional spring–mass lattices, identical stiffness
K=1 N/m, mean mass 2.5 kg, drive amplitude 0.18 in model displacement
units and angular frequency 1 rad/s. Alternating masses 1/4 kg versus
uniform 2.5 kg. Visual spacing and radii are illustrative; model motion
is purely longitudinal and the linear spring law is prescribed. This is
not a molecular simulation or experimental measurement of a material.

The undamped Bloch dispersion of a two-site periodic unit cell is
`omega² = s ± sqrt(s² - 4 K² sin²(q/2)/(m1 m2))`, where
`s = K(1/m1+1/m2)`. The q is phase per unit cell. With m1=1,m2=4
the gap is sqrt(2K/4) to sqrt(2K/1). The same mean mass with identical
sites closes the gap. The transfer matrix trace is
`(2-m1 omega²/K)(2-m2 omega²/K)-2`.
At omega=1 it is −4; the decaying Bloch eigenvalue is negative,
with magnitude exp(-acosh(2)) ≈0.267949 per cell. Equal mean mass does
not imply equal transmission.

Time-domain equation `m_i u_i'' = K(u_{i-1}+u_{i+1}-2u_i)-c_i u_i'`.
A prescribed displacement left boundary is ramped quintically over 24 s;
a fixed far boundary and dashpot taper on the last 24 sites absorb
reflections. The integrator splits exact linear damping around
velocity-Verlet, accounting for boundary work and dissipated kinetic
energy. It is second-order; independent DOP853 and complex harmonic
tridiagonal solve check the finite chain. No damping in the shown
28 sites. Transients from finite ramp can leak into the forbidden band;
do not use the steady-state dB as a real transient attenuation claim.
The long-time time-domain fit resolves a small transient residual.

Source: E. B. Herbold et al., [Pulse propagation in a linear and
nonlinear diatomic periodic chain: effects of acoustic frequency band-gap](https://doi.org/10.1007/s00707-009-0163-6),
Acta Mechanica (2009), numerical/experimental compressed bead chain;
the present model is its idealized linear interaction regime, not a
reproduction of their material tests. [Experimental visualization of
phonon dispersion in one-dimensional monoatomic and diatomic chains](https://doi.org/10.1088/1361-6404/ae96de)
(2026), independent experimental context.

## Reproduce

Node 24, Python 3.12 with SciPy/NumPy, FFmpeg, Blender 4.3.2 CPU.
In this directory `npm ci --ignore-scripts --no-audit --no-fund`.
```
node --test test.mjs
node witness.mjs ../evidence/trajectory.json
node ensemble.mjs ../evidence/ensemble.json
OPENBLAS_NUM_THREADS=1 python verify.py ../evidence
python -m http.server 8768 --bind 127.0.0.1 &
node capture.mjs ../evidence/final
blender -b --factory-startup --disable-autoexec --threads 2 --python-exit-code 1 --python export_asset.py -- "$(realpath ../evidence)" "$(realpath ../deliver)"
for f in H V; do
 ffmpeg -y -framerate 24 -i ../evidence/final/$f/%04d.png -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -threads 2 ../deliver/phonon-$f.mp4
done
python verify_render.py ../evidence ../deliver
```
Local browser only; pinned Three.js + Chromium software. No target
hardware FPS claim. Two independent H/V camera/layout compositions.
The trace is signed node displacement, 3× display scale; the clock
is accelerated 10×. Rendered springs are scaled coils depicting
relative displacement, not stress-resolved spring FEM.
Static GLB is a single solved frame, not an animated asset; arms,
collision and actual acoustic wave radiation are not modeled.
No changes to approved clouds, portfolio, Documentary Engine or main.

## Results (2026-12-23)

- 8 Node tests passed; 256 seeded independent Hermitian Bloch eigenproblems,
  maximum angular-frequency discrepancy 1.30e-13 rad/s.
- DOP853 dynamic reference: maximum displacement error at dt=.02
  2.9283e-4 uniform / 1.8522e-5 alternating; halving dt reduces both
  errors by 4×. Maximum work/energy/dissipation residual 6.813e-5
  relative to peak stored energy.
- At site 24 the maximum transient displacement through 120 s was
  .197728 uniform vs .00177641 alternating (111.3× smaller). Independent
  steady-state solve predicts much stronger attenuation (−137.27 dB)
  at the exact drive frequency; the long-time transient fit does NOT
  resolve that tiny amplitude and must not be used to claim this dB.
- Actual browser capture: 576 native FHD frames, 288 each H/V,
  287/287 geometry ROI transitions changed in both. Decoded min SSIM
  .998425/.999015; actual instance x vs solver ≤4.672e-7, against
  independent integration ≤2.478e-4. 10 draw calls, 129072 triangles.
  Median software rendering/capture/transfer 338.29/284.42 ms, emulated
  mobile 111.33 ms, not hardware FPS. Controls and viewport verified.
- Native 64 spp Cycles still 58.39 s peak RSS 314612 KiB; GLB 116 mesh
  nodes, 61 welded closed mesh primitives, all positive local signed
  volumes, node x coordinates within 4.606e-7 of the model.
- Silent technical loop. No real-material or experimental attenuation
  measurement, no hardware GPU benchmark, no consumer integration.

See results.json and failures.json. No external spend.
