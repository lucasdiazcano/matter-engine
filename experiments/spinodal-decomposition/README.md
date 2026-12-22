# Cahn–Hilliard: conserved composition and phase separation

**Experimental laboratory only.** This is a nondimensional, isothermal,
periodic Model B simulation, constant mobility and gradient coefficient.
It has no momentum equation, hydrodynamic flow, nucleation barrier, elastic
coupling, microscopic chemistry, calibrated material parameters or GPU solver.
The render is an artistic material on a scientifically computed isosurface.
Do not interpret the visible spherical observation crop as a physical wall.
No change to Portfolio, Documentary Engine, their clouds, or Matter main.

## Hypothesis and physical formulation

An initially mixed system within the spinodal has unstable long-wave modes.
A conserved composition evolves according to
`u_t = Δ μ`, `μ = u^3 - u - κ Δu`, with periodic boundaries.
Free-energy density is `(u²−1)²/4 + κ|∇u|²/2`.
Integrating the equation preserves spatial mean; integrating by parts yields
`dF/dt = −∫|∇μ|² dx`. In terms of perturbation v = u−mean,
the Fourier linear symbol is `|k|²(1−3mean²−κ|k|²)`.
The second-order exponential time-differencing method integrates that symbol
exactly and evaluates the residual cubic polynomial twice per step.
We project modes strictly inside ±N/4 per axis, so all cubic products that
alias are outside the retained modes (four-mode sum cannot equal N).
The zero coefficient is preserved. Exact Hermitian symmetry is enforced on
the self-conjugate rFFT plane every step. This is important for unstable
modes: invisible antisymmetric roundoff grows exponentially.

ETD2 is **not** claimed unconditionally energy stable. Every trial uses the
discrete energy computed from the same field and rejects an increase, halves
the step, and refuses an exhausted gate. The small-domain comparison includes
the first-order stabilized semi-implicit control and temporal convergence
against dt=.125, not an exact PDE oracle. A constant and a small-amplitude
single mode are independently checked. The final spatial comparison uses the
same physical initial Fourier polynomial at 96³ and 128³, not independently
generated noise or interpolated reference frames.

## Measured results (Linux CPU, 22 Dec 2026)

- 96³ L=48, κ=1, dt=.5, 360 accepted steps to t=180 in each case.
  Equal mixture: free energy/volume .248128→.126381; structure-factor
  length 9.0856→15.511; maximum saved mean drift 6.81e−18.
  Minority mean −.45: energy .159568→.091003; length 9.0856→16.118;
  mean drift ≤5.56e−17. No accepted energy increases/rejected steps.
- 128³ refinement at t=90/180, projected to 48³: max RMS composition
  discrepancy .0003961. Not a proof of all resolutions or unconstrained
  time extrapolation. The measured 96³ solver wall times were 14.60/11.85 s
  including statistics; process peak RSS 960200 KiB with refinement and
  retained frame arrays.
- Same 64³ small-box dt=.5 vs dt=.125 reference at t=40: ETD2 RMSE
  .002136 vs first-order .113322 (53× lower) for mean zero;
  .001073 vs .154700 (144× lower) for minority. Both methods use
  identical initial condition; equal timestep, not equal cost. At dt=1
  the equal mixture rejected 23 candidate attempts.
- Two tested seeds at 96³: equal mixture produced one connected positive
  and one connected negative component (6-neighbor with periodic face unions).
  Minority occupied ~23.5% positive volume and had 5 / 4 positive components;
  largest fractions .571/.959. This does not establish all minority
  morphologies are disconnected droplets or that a component wraps the torus.
- Rejected numerical baseline: omitting exact Hermitian projection caused
  7.632% nonrepresentable Fourier residual at t=154.3125 and exhausted the
  energy gate. Reproduced by negative_control.py. Raw spectral energy .128974
  versus physical projected .128329. The corrected solver reaches t=180.
- Rejected visual baseline: smaller L=32, capped observation sphere, pale
  surfaces and gray floor hid topology. Final larger L=48, open observation
  crop, three-dimensional physically shaded interface, dark studio and the
  actual central composition slice (fixed ±1 color scale). No fake
  mesh deformation, no per-frame procedural noise, no claim of measured
  constituent optical constants. PBR studio lighting is illustrative.
- Flying Edges extraction from the u=+.20 field, native normals, clip to
  spherical radius .91; independent trilinear sample probe max absolute
  level error .01946, max sampled p95 .000578. Clipping is a display operation.
- 292 native WebGL panes H/V (146 each), 240 unique decoded Full HD frames
  (120 per format, 5 seconds at exactly 24 fps). First 73 frames cover all
  solved snapshots t=0…180; final 47 explicitly replay central-plane data.
  The minority has no u>.20 geometry at the first two states, producing
  repeated native background; measured time and slice still change.
  Desktop canvas software capture medians 293–656 ms including PNG readback;
  2–3 draws including floor/ring; up to 123589 triangles. **No target GPU
  performance claim.** This remains unsuitable for automatic home integration.
  UI pause/seek/rotate/reset/reduced-motion/390px layout tested; no GL errors.

## Reproduction

Python 3.12 with numpy, scipy, vtk, pillow; ffmpeg 7.1.6 tested.
Node 24 with pinned browser dependencies. All model computations local.
The generated media and vendor dependencies are intentionally not in Git.
From this directory:

    python3.12 -m unittest -v test_solver
    python3.12 experiment.py
    mkdir -p output/control
    mv output/results.json output/symmetric.npz output/minority.npz output/control/
    python3.12 large.py
    python3.12 extract.py
    python3.12 extra.py
    sh browser/setup.sh

For the rejected capped visual control, run extract_capped_control.py
against the small-domain fixture before replacing it with the large one;
the current final viewer has dark lighting. The original lighting source
is web/viewer-capped-control.js. Keep its output separate.

Serve from this directory on loopback port 8793 and, in browser/, run
`node capture.cjs preview` then `node capture.cjs full`.
To run the UI check, serve loopback port 8794 and run `node ui.cjs > ui.log`
from browser/. Then from the experiment root:

    python3.12 compose.py H
    python3.12 compose.py V
    python3.12 validate.py

Actual observed values and artifact hashes in RESULTS.json. No release
gate for the portfolio is authorized or passed.

## Primary references

- Cahn & Hilliard, J. Chem. Phys. 28 (1958), free energy and gradient term,
  https://doi.org/10.1063/1.1744102.
- Cahn, Acta Metallurgica 9 (1961), spinodal growth,
  https://doi.org/10.1016/0001-6160(61)90182-1.
- Cahn, J. Chem. Phys. 42 (1965), isotropic spinodal structure,
  https://doi.org/10.1063/1.1695731.
- Cox & Matthews, J. Comput. Phys. 176 (2002), exponential time differencing,
  https://doi.org/10.1006/jcph.2002.6995.
- Eyre (1998), gradient-stable Cahn–Hilliard time stepping, alternative
  method consulted; our measured energy gate is not its unconditional
  stability theorem: https://www.math.utah.edu/~eyre/research/methods/papers.
