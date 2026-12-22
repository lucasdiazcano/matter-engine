# Excitable media witness — acceptance set before simulation

Hypothesis: a broken excitation front in a two-variable Barkley medium winds
into a rotating wave instead of simply diffusing away; three-dimensional
coupling can sustain a twisted scroll from an explicitly twisted initial
front. Test a planar and twisted initial condition in the same local PDE.
No claim to reproduce a particular chemical recipe or cardiac tissue.

1. Use bounded explicit SSPRK2, second-order finite volume flux with no-flux
   x/y and periodic z; dimensionless D=1, a=.55,b=.05,epsilon=.02.
   Require a sufficient monotonic step bound, no clipping or renormalization.
2. Zero rest must remain exact; one homogeneous cell and spatial diffusion
   manufactured tests; z-uniform 3D must preserve invariance and equal 2D.
3. Quantify excitation activity, phase winding on each z section, measured
   rotation at a fixed point or ring, and convergence vs spatial/temporal
   refinement. Field positivity and finite numerics throughout. A winding
   diagnostic has threshold/phase conventions, not an anatomical filament.
4. Render actual u and recovery v fields, and extract actual u=.5 geometry;
   no fresh noise, imposed spin, repeated/crossfaded images or post-hoc
   fabricated waves. Inspect successive snapshots, compare initial/late
   geometry and fixed-camera diffusion-only control. Separate colour from
   physical model. H/V native compositions; no GPU qualification.
5. Keep private isolated branch only if useful; preserve failures and
   distinguish spatial grid sensitivity from convergence. Never claim
   real chemistry or flight/portfolio integration.

Exploratory extension after float32 failure: compare analytic homogeneous
recovery to high-accuracy solve_ivp at .006/.003/.0015/.00075; require
double default error below 1e-4 at .003 and improvement on refinement.
Retain single precision negative result.

Exploratory extension after recognizing the leading stencil anisotropy:
evaluate nonnegative 19-point operator against the 7-point control on a
circular wave. Report both directional radius deviation and mean radius;
verify standard tests for both. At held-out N=192 require lower angular
deviation; do not assert better absolute propagation or speed automatically.

To make fast extinction visually inspectable, add actual extra output
snapshots during the first five time units without changing the solver step.
Require byte-equivalent common snapshots against the normal 0.2 clock.
