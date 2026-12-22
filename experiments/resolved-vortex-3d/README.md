# Resolved three-dimensional vortex and conservative pigment witness

**Experimental, offline CPU, not integrated.** Builds on the 2-D conservative
transport witness. Source: Brachet et al., *Small-scale structure of the
Taylor–Green vortex*, JFM 130 (1983), [primary paper](https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/abs/smallscale-structure-of-the-taylorgreen-vortex/5C32D7A4CDF8E2A200FF62A046BC2F5B).

In a periodic cube [0,2π)^3, initial velocity is
(sin x cos y cos z, -cos x sin y cos z, 0). Incompressible Navier–Stokes is
advanced via ∂t u = P(u × ω) + νΔu, using Fourier Leray projection, strict
2/3 truncation of nonlinear products and classical RK4. ν=.01, U=L=1.
This resolves a low-Re witness, not a certified turbulent DNS. Vortex stretching
is measured as <ω·(ω·∇)u>. Energy balance is dE/dt = -ν<|ω|²>.
The scalar scheme then projects face velocities via a matching discrete
periodic divergence and gradient, and uses SSPRK2 with donor or MC slopes,
identical physical diffusivity and bounded positive CFL. Mean pigment is
conserved without scalar clipping or renormalization. Tracer velocity is
the average of the start/end-step projected faces.

## Reproduce
Existing NumPy, SciPy, Pillow, FFmpeg, no new paid service. From this directory:
```
python -m unittest -v test_vortex test_tracer
OPENBLAS_NUM_THREADS=1 python run.py 48 .04 4.8 4
OPENBLAS_NUM_THREADS=1 python run.py 64 .02 3.2 8
OPENBLAS_NUM_THREADS=1 python dye_run.py
OPENBLAS_NUM_THREADS=1 python render.py
OPENBLAS_NUM_THREADS=1 python render_surface.py
OPENBLAS_NUM_THREADS=1 python render_filaments.py
OPENBLAS_NUM_THREADS=1 python dye_render_wide.py
ffmpeg -framerate 8 -i dye_wide/%04d.png -c:v libx264 -pix_fmt yuv420p dye.mp4
```
Each rendered sample is from a genuinely evolved state, sampled every .16
simulation time (8 frame/s presentation, no interpolated frames). Render
maps are artistic optical approximations, not measured emission/absorption.
The scalar volume is cropped to the central periodic domain, gently tapered
at its viewing edges, and cubic reconstruction is clipped ONLY in the display
sampling to avoid ringing. The simulation itself is not clipped.
Confine the witness to the lab pending a visual and GPU performance gate.

## Actual run
- 48³, dt=.04, t=4.8: energy .125 → .0765589, enstrophy .375 → .6485315,
  maximum vorticity 2 → 4.77196, final stretching .307725, z velocity
  RMS .164770 from zero. Relative integrated energy-budget residual 2.39e-5;
  wall time 5.34 s, not frame rate.
- 64³ dt=.02 t=3.2: .09651281 energy vs .09651299 at 48³; maximum vorticity
  2.55512 vs 2.52177. Joint time/grid refinement, not independent convergence.
  16.57 s CPU, integrated budget residual 1.56e-4 (coarse diagnostic sampling).
- Two pigment streams: 48³, t=4.8, D=.0006, same flow and time step;
  MC variance .00064797 vs donor .00032770 (1.98x). Max absolute per-pigment
  mean drift 1.31e-18, max discrete divergence 2.02e-15. Both nonnegative.
  Coupled CPU solver and two pigment schemes 11.28 s.
- Eight unit tests: all pass, including analytic shear decay, inviscid energy,
  projector, discrete divergence, scalar bounds and conservation.

## Visual evaluation / rejected alternatives
Broad vorticity volume was too soft. Thresholded iso-surface exposed discrete
ray hits, jagged silhouettes, and visible crop; rejected as a hero material.
Higher-vorticity rendering distinguishes stretched filaments but still
looks soft. Narrow dye camera cropped the transported ribbons; wider fixed
camera restores their shape and shows a genuine difference in diffusion.
Even the MC result remains blurry and does not beat the approved portfolio.
Not a reason to merge or publish. Direction: use this reference for a
GPU-oriented solver with better resolved advected detail, and compare with
the existing prescribed high-frequency cloud field at the same camera/light.
No target GPU results; no consumer or main changes; $0.

## Refinement follow-up
`python refined_dye_run.py 64` uses the same analytic initial data and
coefficients, dt=.02 rather than .04, and 64³ cells. At t=4.8, MC variance
.00075037 vs donor .00038591 (1.94×); MC retains 15.8% more variance than
48³. Discrete divergence <2.89e-15; per-pigment mean drift <8.7e-19,
nonnegative. Runtime 50.16 s vs 11.28 s (concurrent rendering activity
means this is a rough wall-clock observation, not an isolated timing).
`python dye64_matched_render.py` matches the physical extent of the
display-edge taper and light taps across grid sizes. The same-view end
stills remain visibly soft, with only modest improvement. This is evidence
against blindly increasing grid size for the website. Preserve 48³ as the
cheap benchmark and investigate finer advected material detail instead.
