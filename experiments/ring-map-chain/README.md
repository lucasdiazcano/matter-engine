# Localized vortex ring: transported material / bounded map chain

Private laboratory experiment. No changes to main, portfolio, Documentary
Engine or the previously accepted cloud. Not a turbulence DNS, a live GPU
solver or a calibrated simulation of smoke buoyancy.

## Hypothesis and baseline

The prior 3D Taylor–Green witness resolved incompressible velocity but
coarse passive pigment looked blurry. Test whether a localized vortex can
carry a pre-seeded fine material through a resolved velocity field without
losing detail to repeated scalar interpolation, and whether the map remains
injective. The prior prescribed billow is a separate visual comparator,
not a physics benchmark.

Use the existing rotational Fourier Navier–Stokes integrator in
`resolved-vortex-3d` (Leray projection, dealiased nonlinear terms, RK4).
Initial azimuthal Gaussian-like vorticity is smooth and axisymmetric around
the y axis, core radius .92, width .34, center y=-.9, periodic box [0,2π)^3.
Spectral velocity initialization is i k×omega / |k|², then projected and
scaled to max speed 1.25. Viscosity .008, 48³ grid, dt .04, 60 steps.
Pigment has no feedback into pressure and no explicit diffusivity.
Physical vorticity evolves; high-frequency pigment was authored once and
does not mean subgrid turbulence has been solved.

Primary references: [Saffman, The Velocity of Viscous Vortex Rings](https://doi.org/10.1002/sapm1970494371);
[Yin, Schneider & Nave, Characteristic Mapping Method, JCP 2023](https://doi.org/10.1016/j.jcp.2022.111876).
Our method uses passive scalar transport, not their full vorticity solver
or its third-order convergence claim.

## Rejected coarse-composed map, measured

Same two-pigment starting field: 48³ conservative finite volume MC,
96³ repeated semi-Lagrangian interpolation (same midpoint velocity
sampling), and 56³ composed displacement with a once-sampled 96³ source.
The coarse FV starts from a block average (half fine-cell phase offset
compared with nodal coordinates; not a strict pointwise convergence test).
Mass comparison is still valid.
At t=2.4:

- FV per-pigment mean drift ~5.75e-9 relative; fine SL lost 8.55% / 8.09%.
- Single composed backward map gained 1.63% / 1.22%; retained visibly
  narrower material detail (gradient energy .30077 vs .03501 in fine SL),
  but minimum sampled Jacobian -0.8597, 0.1435% nonpositive samples.
  Reject it despite greater visual detail; that coarse interpolated map
  can fold. Both its measured mass and its geometric map are inaccurate.
- Actual velocity divergence ~2.95e-17, ring dye center rises from -0.929
  to +0.150. This is not a real-world distance/speed or a specific experiment.
  Runtime 167.27s incl three CPU-rendered candidates.

## Bounded short-map chain

For trilinear displacement d(x), each column of its cell Jacobian is a
convex combination of the corresponding four edge differences / h.
Therefore `B = sqrt(sum_j(max_edges ||Δ_j d / h||²))` bounds
the Frobenius norm of ∇d, hence spectral norm, everywhere in each cell.
If B < 1, the periodic lift F(x)=x+d(x) is bi-Lipschitz:
||F(x)-F(y)|| >= (1-B)||x-y||. F has unique inverse by contraction;
periodic equivariance gives injectivity on the torus. The local determinant
stays positive almost everywhere via I+s∇d, s in [0,1]. This is a bound on
the represented real trilinear interpolant, not on true NS integration.
Use B < .8, split interval recursively before accepting. Retain short
maps individually and compose point queries in reverse time order.
Do not rebake the chain to a coarse map: our diagnostic coarse rebake
still generates negative sampled determinants.

23 accepted intervals, maximum B .78607179; independently sampled
20,000 actual composed-map finite differences gave min determinant .81458,
median .999937, max 1.17799, zero nonpositive samples, RMS det error .007617.
The theoretical positive-determinant argument is stronger than a sampled
central-difference check; floating point and trajectory approximation remain.
Final raw same-ring mass drift +.4001% / +.4302%, gradient energy .27127
vs .03501 fine repeated SL (7.75x), no clipping or renormalization.
Same original prior authored cloud instead of ring dye: raw final mass
error +.135% / +.510%; no boundary-wrapped mass in five snapshots.
Direct trajectory disagreement versus the same velocity integrator:
RMS .01537 over 15k mixed uniform/material points; .02613 inside
material-weighted samples. Not accuracy-improvement proof versus old map
(the old RMS used different uniform-only points). No claim of exact
incompressibility of this numerical map, only fold prevention.
Runtime 170.25s with offline rendering and comparison.

## Display reconstruction

The prior cloud atlas was preserved exactly, with a fixed camera and same
optical gain (1.2) between prescribed shear and resolved chain. A ring
flow turns it into a rolling toroidal plume. Strong stretching produces
moire/alias patterns at late samples. Isotropic mip-filtering erased them
but also made the material excessively soft; reject that as default.
Directional footprint integration estimates the map gradients along the
three display axes and averages up to 5×3 midpoint samples along the two
dominant directions. Positive samples only. It is an approximation of a
subvoxel material integral, not physical diffusion and it never changes
the velocity or mass diagnostics. It removes most stripes while retaining
more transverse structure than isotropic blur.

Independent 3,000 points inside visible high-compression material at t=1.4,
128³ display grid, reference average of 64 actual mapped world subpoints:
density MAE raw .02967, isotropic .07584, directional .003766
(87.3% lower vs raw). RMSE .05817/.12364/.00796. Relative standard deviation
vs reference 1.0317/.8777/1.0032. Directional coverage ~1.09M voxels, mean
4.01 samples, maximum 15. This is local density integration, not a
human realism score or actual GPU cost. The initial fluffy shape stays
rich but a strongly circulating plume smooths as expected; the final
shape does not yet surpass the approved portfolio for visual quality.
The current CPU chain query is not suitable as a direct per-ray GPU
implementation. Keep private until compact real-time representation,
target GPU measurement and visual review pass.

## Reproduce

Use prior sibling code verbatim; no additional deps beyond existing
NumPy/SciPy/Pillow/FFmpeg.
```
python -m unittest -v test_ring test_chain test_footprint
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=2 python ring.py
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=2 python billow_ring.py
python verify_chain.py
python mip_density.py
python anisotropic_density.py
python footprint_bench.py
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=2 python native_motion.py
ffmpeg -framerate 25 -i native_frames/%03d.png -c:v libx264 -pix_fmt yuv420p native-motion.mp4
```
Generated arrays/maps/frames only in local scratch. Initial numerical test
zero-map max floating-point difference 2.13e-6 for Float32 nodal sample,
tolerance 4e-6; 14 tests pass. No external provider, CI or spend.

Native motion witness: regenerated the same resolved velocity. Composed each
completed certified interval and an independently integrated partial interval
at every solved step, rather than interpolating rendered frames or terminal
composite maps. 61 actual unique decoded 600² frames at 25fps, 2.440s
(includes t=0 and t=2.4 samples), 302.85s offline CPU; not interactive FPS.
Decoded contact first/quarter/middle/three-quarter/last inspected.
Two comparison encodes 13/13 and 21/21 unique decoded frames. Visual
rolling/translation is meaningful, but the final smooth mushroom and
residual banding still miss the artistic goal. Retain the general map-chain
and footprint techniques; do not promote the shape. Next optimization
should preserve chain validity without evaluating all 23 maps per ray and
test on target GPU. Also vary forcing regimes instead of endlessly tuning
this one ring.

Decoded motion check (8-bit RGB): median adjacent-frame MAE at submap
boundaries 1.530 versus 1.499 away, max 2.631. Thresholded visible centroid
y 410.7→261.3 px upward, minimum image-edge margin 36 px. No sustained
jump visible in contact sequences; these metrics do not prove naturalness
or global continuity at arbitrary sampling rates.
