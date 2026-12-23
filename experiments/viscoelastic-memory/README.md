# Mechanical memory — finite-rate viscoelasticity witness

## Question and result
Can one constitutive update drive the same mechanical history in a numerical
verifier, browser and editable Blender/GLB geometry, rather than creating a
hand-animated impression of elasticity? Under exactly the same prescribed
normalized stress, an elastic body returns immediately after unload, a standard
linear solid continues recovering, and a Maxwell fluid retains the accumulated
dashpot strain. All are idealized scalar models, not a calibrated polymer,
experimental movie or a 3D continuum solution. In particular, the displayed
Maxwell coupon is a schematic kinematic witness; it is not a claim of an
unsupported viscous fluid holding a dogbone shape.

## Model and references
Lin, Chen, Lin & Chang (2022), *Constitutive Equations for Analyzing Stress
Relaxation and Creep of Viscoelastic Materials Based on Standard Linear Solid
Model Derived with Finite Loading Rate*, Polymers 14, 2124,
https://doi.org/10.3390/polym14102124. Also Roylance, MIT 3.11, Viscoelasticity,
https://web.mit.edu/course/3/3.11/www/modules/visco.pdf (SLS compliance).
The primary paper explains why finite loading rate matters.

Let (z) be the dashpot strain. The parallel equilibrium spring and Maxwell
branch give `s=(Eeq+Em)*e-Em*z` and `eta*z'=Em*(e-z)`.
Consequently `z'=b*s-a*z`, where `b=Em/(eta*(Eeq+Em))`, `a=b*Eeq`.
For a linear stress segment over h, the exact update is
`z1=z0+h*((b*s0-a*z0)*phi1(a*h)+b*(s1-s0)*phi2(a*h))`,
with phi1=(1-exp(-x))/x, phi2=(x-1+exp(-x))/x².
Small-x series avoid cancellation; the Maxwell limit has a=0.
The energy audit uses elastic storage
`U=.5*(Eeq*e²+Em*(e-z)²)` and dissipation `eta*(z')²`.
`s*e'=U'+eta*z'²`. The independent oracle differentiates the constitutive
equation and solves directly for macrostrain using Radau; it does not reuse
the exact z update. Tests include reversed load, stiffness variation,
zero equilibrium modulus, and subdivision.

The synthetic stress increases to 0.026 E0 over 0.8 s, holds until 3.6 s,
unloads by 4.4 s, then stays zero through 8 s. Instantaneous modulus E0=1
for all three. Equilibrium/Maxwell modulus and viscosity:
elastic (1,0,1.4); SLS (.35,.65,.91); Maxwell (0,1,1.4).
The remaining strain at exactly 8 s is 0, 1.055887%, and 6.685714%.
The SLS eventually recovers; the Maxwell strain is permanent under this model.

Geometry uses axial stretch lambda=1+3*e and transverse scale lambda^-1/2
as a volume-preserving display mapping, not a derived finite-strain law.
The actual strain percentages and time axis are unamplified. Colors are category
labels. No measurement, molecular simulation, fracture, or necking claim.

## Reproduce
Python 3.12 core has no dependencies; independent verification uses NumPy/SciPy.
Run in this directory:
```sh
python3.12 -m unittest -v
OPENBLAS_NUM_THREADS=1 python3.12 verify.py
```
To run browser, place this directory at experiments/viscoelastic-memory in
an isolated work root. Copy its pinned package.json and package-lock.json
into work root/browser/, and copy capture.mjs and check-glb.mjs there.
```sh
mkdir -p deliver
cd browser && npm ci --ignore-scripts --no-audit --no-fund && cd ..
python3.12 -m http.server 8766 --bind 127.0.0.1
# In the same network namespace:
node browser/capture.mjs
blender --background --factory-startup --disable-autoexec --threads 2 \
  --python-exit-code 1 --python experiments/viscoelastic-memory/native.py -- deliver
node browser/check-glb.mjs
```
Open localhost:8766/experiments/viscoelastic-memory/lab.html for live playback.
Use ?capture for deterministic frame stepping. The capture scripts deliberately
use software Chromium. Do not interpret their readback timings as GPU frame
rates. No portfolio/Documentary Engine imports, publishing, or paid services.

## Validation and iterations (2026-12-23)
- Eight unit tests passed (six constitutive plus two GLB co-timed-track tests).
  Forty signed/unsigned independent Radau comparisons: maximum strain error
  6.064e-12; work minus storage and dissipation residual 1.388e-17.
  The explicit Euler baseline diverged for the stiff synthetic case at
  12/24 fps; exact subdivision preserved the final solution to <7e-17
  over the tested parameter/clock grid. This is not a calibration.
- Initial vertical labels overlapped specimens. Corrected labels via camera
  projection, beveled grips, and introduced actual instanced gauge marks.
  60 to 36 draw calls; same frame 103 at both aspect ratios: H maximum pixel
  difference zero, V maximum one of 255 (mean 4.823e-7). These are
  scene-specific readbacks, not performance on the user's GPU.
- Native Cycles CPU 1280x720, 96 samples, no denoiser; 113.29 s including
  setup, render and export, 307288 KiB peak subprocess RSS. 193 evaluated
  poses, maximum transform error 5.941e-8 and volume ratio error 1.117e-7.
  The native image is schematic, with residual path-tracing noise.
- Blender 4.3.2 emitted six separate GLB actions despite SCENE mode.
  Rejected that export as a single-clip witness. Combine only disjoint,
  identically clocked animation channels, with all BIN bytes unchanged:
  `mv deliver/Mechanical-memory.glb deliver/Mechanical-memory-unpacked.glb`
  then `python3.12 experiments/viscoelastic-memory/pack_animation.py deliver/Mechanical-memory-unpacked.glb deliver/Mechanical-memory.glb`.
  Verify geometry using `python3.12 experiments/viscoelastic-memory/audit_glb.py deliver/Mechanical-memory.glb`.
  Three actual closed positive-volume coupon meshes (12,412 triangles
  each); GLTFLoader loaded 60 meshes / 84,348 triangles and one 8 s clip
  with nine tracks. 192 times checked against numerical results, max
  transform error 1.031e-7; GL error 0.
- Two independently composed FHD 8 s outputs at 24 fps. 192 unique source
  and decoded frames per aspect; all 191 source ROI transitions changed.
  Contact sheets from actual decoded files and native render inspected.
  Software Chromium checked pause/resume and no horizontal overflow at
  390x844. No audio in these technical witnesses, no claim of physical
  mobile performance. All files and measured data remain private.
