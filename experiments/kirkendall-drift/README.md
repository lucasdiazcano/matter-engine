# Kirkendall marker drift / Darken ideal binary diffusion

## Scientific question
Can a material coordinate move in a solid diffusion couple, despite no net
laboratory volume flux? Compare two equal-volume constituents with swapped
intrinsic diffusion coefficients, and an equal-coefficient control. This is
a synthetic, dimensionless, isothermal, single-phase substitutional model,
not a particular calibrated alloy, literal atomic trajectory, porosity model,
or mechanical stress calculation.

Darken, *Diffusion, Mobility and Their Interrelation Through Free Energy in
Binary Metallic Systems*, Trans. AIME 175 (1948), 184–215, equations 6–8,
https://home.agh.edu.pl/~dabrowa/files/Darken---1948full.pdf (p. 7 of PDF
excerpt). Also primary derivation of lattice and laboratory flux in
https://doi.org/10.1103/PhysRevE.100.022112 (2019), Sec. II Eqs. 1–2.
Historical evidence: Smigelskas and Kirkendall, *Zinc Diffusion in Alpha
Brass*, AIME 171 (1947), 130–142. The latter is context, not a source of the
synthetic parameter values.

## Equations
Let c be the mole fraction of A, with constant total site density and equal
partial volumes; B fraction 1-c. Use constant intrinsic diffusivities DA, DB.
In the lattice frame the fluxes are JA=-DA c_x, JB=DB c_x. Zero volume flux
in the laboratory frame requires vK=-(JA+JB)=(DA-DB)c_x; consequently
JA_lab=JA+c*vK = -[(1-c) DA+c DB] c_x.
The interdiffusion PDE is c_t = d_x(D(c)c_x), D(c)=(1-c)DA+c DB, with zero
flux at each closed boundary. A material marker solves dX/dt=vK(X,t).
Conservative cell-centered finite volume integrates the affine diffusivity
exactly across a face, equivalently differentiating
Phi(c)=DA*c+(DB-DA)*c²/2. Explicit SSPRK2 advances both field and marker with
dt<=0.45 dx²/max(DA,DB). Boundary faces have zero flux. No ad hoc clipping
or renormalization. Positive diffusion coefficient and maximum principle
bound the field; mass of both constituents conserved. Markers are passive
lattice coordinates. This approximation assumes local equilibrium of
vacancy sources/sinks, not void nucleation.

Initial c=.5-.4*tanh(x/.12) on [-4,4], model time 0→1.2. DA=1, DB=.16
and the reverse, plus equal DA=DB=.58. No physical units assigned. The
initial composition is A-rich on left and B-rich on right. With DA>DB,
vK is negative and the marker moves left; swapping coefficients reverses
the direction. Equal intrinsic diffusivity gives exactly zero marker drift,
even as the concentration spreads. The equal-D profile is a control, not
necessarily an identical interdiffusion profile.

## Reproduction
Use local Python/NumPy/SciPy, no network or providers required for solver.
From experiment directory (make evidence/ and deliver/ first):
- cd src; OPENBLAS_NUM_THREADS=1 python3.12 -m unittest tests -v
- OPENBLAS_NUM_THREADS=1 python3.12 benchmark.py
  (independent even-extension Fourier pseudospectral spatial operator,
  DOP853 integration, Fourier derivative evaluated at the actual marker)
- blender -b --factory-startup --disable-autoexec --threads 3 --python-exit-code 1 --python native.py
- python3.12 verify_glb.py

For browser visualization copy evidence/trajectories.json into browser/,
use pinned dev tools from package lock (npm ci --ignore-scripts --no-audit
--no-fund; local cached packages if available). Serve this directory only
on loopback port 8781, e.g. python3.12 -m http.server 8781 --bind 127.0.0.1.
Open index.html; pause/resume and replay are local. The material tint is
an artistic interpolation between bronze and cool silver-blue colors, not
spectroscopic composition or a grain simulation. Actual per-ring scalar
composition and marker position come from the computed solution; stationary
micro-roughness is an optical illustration. No simulation of literal
atomic motion is implied.

For fixed-clock clips run node capture.mjs final H and V from browser/.
Encode 192 frames at 24 fps as H264 yuv420p:
    ffmpeg -framerate 24 -i evidence/H-final/%04d.png -c:v libx264 -threads 3 -crf 19 -pix_fmt yuv420p -movflags +faststart deliver/Kirkendall-H.mp4
Repeat V, then run validate_video.py from experiment root. The 193 solver
sample instants are mapped to 192 output frames including both endpoints;
one doubled selection at mid-time has 0.004197 model-unit marker travel
(~0.053% of width, under one pixel on the displayed bar), no altered
material coordinates. No optical-flow invented frames.

Native GLB includes two closed composition-tinted specimens and inert wire
markers at time 1.2, COLOR_0 and custom _MOLE_FRACTION_A scalar attribute.
The bar coordinates are display-scaled by 0.8 in x. Color is false color;
numeric fraction is independently verified. Native Cycles still is a
separate optical illustration of the same numerical state. No promotion to
portfolio, no consumer changes, no GPU performance or real alloy calibration
claim. $0.
