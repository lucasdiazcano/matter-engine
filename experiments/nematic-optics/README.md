# Nematic optical laboratory: the Fréedericksz transition

A self-contained opt-in Matter Engine experiment, with a comparison of fixed
molecular orientation versus a field-responsive nematic. The same uniform
magnetic field is applied to separate cells of thickness 2.4–4.8 μm. The
director (local mean orientation, not a collection of explicitly simulated
molecules) rotates in the x–z plane, allowing a different spectrum through
crossed ideal polarizers. The cells are deliberately independent; lateral
coupling and edge fringing are excluded. The 3D director view exaggerates
depth and uses unoriented ellipsoids for readability.

## Physical model

Rigid planar anchoring at z=0,d, positive magnetic susceptibility anisotropy,
one Frank elastic constant K, constant prescribed B along z. Write x=z/d,
theta measured from the plane, and b=B/Bc. In units K/d,

$$F[\theta]=\tfrac12\int_0^1[(\partial_x\theta)^2-(\pi b)^2\sin^2\theta]dx.$$

For uniform B in this approximation,
$B_c=\pi\sqrt{\mu_0K/\Delta\chi}/d$. The Euler–Lagrange equation is
$\theta''=-(\pi b)^2\sin\theta\cos\theta$. A quadratic expansion in
sin(πx) gives a stability threshold b=1. Below it the global minimum is
planar. The symmetric tilted branch above threshold obeys

$$K(m)=\pi b/2,\quad m=\sin^2\theta_{max},\quad
\sin\theta(x)=\sqrt m\,\mathrm{sn}(\pi b x\mid m).$$

Here K(m) denotes the complete elliptic integral, not the elastic constant.
The dependency-free JS solver inverts K via arithmetic-geometric mean and
bisection, then integrates the regular ODE outward from the center using RK4.
The boundary mismatch is reported before setting the known anchors to zero.
The independent Python validator uses SciPy's elliptic functions directly,
not the JS solver, and a separate quadrature for optical path. At threshold,
tilt is proportional to 2 sqrt(b−1). We compare the physically responsive
branch to a deliberately incorrect locked-director control, not to a
commercial LCD panel. No backflow, viscosity/dynamics, unequal Frank
coefficients, finite anchoring, magnetic field distortion, defects or
fluid flow are computed.

For test light normally incident along z with fixed x-axis azimuth,
$n_{eff}(\theta)=n_on_e/\sqrt{n_e^2\sin^2\theta+n_o^2\cos^2\theta}$.
Integrate $(n_{eff}-n_o)$ over the cell to obtain optical retardation R
(in nm). Crossed ideal polarizers, input azimuth α=45°:
$T(\lambda)=\sin^2(2\alpha)\sin^2(\pi R/\lambda)$, relative to intensity
after the input polarizer. The independent optical check multiplies
2,048 complex Jones slices for each wavelength. Synthetic constants
n_o=1.52,n_e=1.72 are wavelength-independent, not a measured mixture.
The modeled illumination is equal-energy visible light 380–780 nm,
integrated at 2 nm with the Wyman et al. analytic approximate CIE observer,
XYZ→linear sRGB and white normalization. We preserve the spectrum and
compute its relative photopic Y. Display gamut mapping compresses chroma
toward a neutral axis while preserving Y exactly. It does not make out-of-gamut
chromaticities reproducible. The clamped baseline is retained for comparison.

Three.js renders the optical color as a normal-incidence surface proxy
(no real-time anisotropic transport). Blender/Cycles displays the same mapped
spectral RGB as an emissive proxy under procedural stage lighting, not a
ray-traced polarizer or measured photograph. GLB is a static frame, not
an animated LC solver; the glyph mesh has the custom per-vertex
`_DIRECTOR_TILT` attribute in radians. Geometry is exaggerated for educational
use. Camera inspection of the native proxy can inform future lighting, but
doesn't supply proof of physical polarization transport from arbitrary angles.

## Reproduce locally

Run from this experiment's root with Node 24 and installed optional
NumPy/SciPy/Pillow and FFmpeg:
```
mkdir -p evidence deliver
node --test src/nematic.test.mjs
node src/benchmark.mjs
OPENBLAS_NUM_THREADS=1 python3.12 src/independent.py
blender --background --factory-startup --disable-autoexec --threads 2 --python-exit-code 1 --python src/native.py -- "$PWD/browser/data.json" "$PWD/deliver"
python3.12 src/verify_glb.py deliver/Nematic-optical-lab.glb evidence/glb.json
```
Run the pinned browser dependencies already installed (Three 0.180.0,
Sparticuz Chromium 158.0.0, Playwright 1.62.1). Serve `browser/` using
`python3.12 -m http.server 8782 --bind 127.0.0.1`. The local lab has play/pause
and a sweep slider. For screenshots run from browser/:
`node capture.mjs preview H`, then `node capture.mjs final H` and
`node capture.mjs final V`. Encode PNGs at 24 fps using H.264 CRF 17,
yuv420p, and run `python3.12 src/validate_video.py` from the experiment root.
No public deploy, hosted CI, paid tools or new provider.

## Sources

- E. Schröder, *Nematic liquid-crystal director configuration for
  general elastic coefficients*, Phys. Rev. E 62, 8830 (2000),
  https://doi.org/10.1103/PhysRevE.62.8830 ,
  https://fy.chalmers.se/~schroder/Papers/pre_schroder00.pdf .
  This experiment is the simpler one-constant, strong-planar, uniform-field
  special case; the general solution handles more physics.
- Wyman, Sloan & Shirley, *Simple Analytic Approximations to the CIE XYZ Color
  Matching Functions*, JCGT 2(2), 2013, Eq. 4, https://www.jcgt.org/published/0002/02/01/ .
  Approximate observer curves, not exact CIE tabulation.
- Independent Jones transmission derivation and numerical check under the
  stated assumptions; see src/independent.py.

This model is for controlled synthetic illustrations. No consumer integration,
GPU/mobile hardware performance or photorealistic calibrated material claim.

For actual browser import, copy the generated GLB to `browser/Nematic-optical-lab.glb`
and run `node check_asset.mjs` from browser/ against the local server. This
loads the actual GLB, checks the director attribute and turns the camera.
`node compare_batches.mjs` compares identical geometry/colors with explicit
objects vs instanced batches in the same software WebGL context.
`node check_controls.mjs` checks the 390×844 local interactive layout,
slider, pause and resume. These are software-browser checks, not measurements
of a production GPU or an iPhone.
