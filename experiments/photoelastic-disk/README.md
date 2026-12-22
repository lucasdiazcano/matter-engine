# Photoelastic disk / research witness

A new material study independent of all consumer applications. A thin,
transparent linearly elastic disk is subjected to radial compression at
two opposite finite arcs. Its principal stress difference produces
birefringence; crossed linear and ideal circular polariscopes therefore
produce different fringe fields even with the same load. No prescribed
rainbow palette drives the animation. The calculation is a 2D normal
incidence optics/plane-stress model, not a 3D finite-element simulation or
a measured specimen. Illustrated jaws and the rim are display geometry.

## Governing model

For a point force P at each pole of diameter 2R and thickness t,
superpose the two Flamant solutions plus the uniform correction
P/(πRt) I so the unloaded circular boundary is traction-free.
A finite arc is obtained by rotating this antipodal solution and
integrating its tensor over angles [-α, α]; radial weights are
P dθ/(2 sin α), so each pole has net vertical load P. Gauss-Legendre
quadrature is evaluated once at maximum load (linear elasticity permits
scaling by load). The principal difference is
sqrt((σxx-σyy)^2 + 4τxy²), axis θ = atan2(2τxy,σxx-σyy)/2.
The optical path difference Δ = Ct(σ1-σ2); intensity at each wavelength
is sin²(πΔ/λ) for an ideal dark-field circular polariscope and multiplied
by sin²(2(θ-αp)) for crossed linear polarizers.

An illustrative C=65e-12 Pa^-1, radius 35 mm, thickness 6 mm, arc
half-angle 7°, load 0–1200 N. No physical calibration or fracture claim.
The spectrum is integrated with a 6500 K Planckian source, analytic CIE
approximation (Wyman et al. Eq. 4), XYZ-to-linear-sRGB and display white
balance. Not an exact D65 source, not arbitrary hue ramp. Negative
out-of-gamut RGB is clipped, and a fixed tiny display leakage and
non-quantitative rim/jaws are used. Near the idealized contact edge,
the outer 1.5% of radius is omitted from the numerical optical field.

## Reproduction

With Python + NumPy, Pillow, FFmpeg:
```sh
python -m unittest -v test_photoelastic
python render.py
python pack.py
python -m http.server 8763
```
Open localhost:8763. The WebGL2 viewer uses one full-screen triangle,
one static two-channel deviatoric stress texture (RG32F) and a 4096-entry
spectral LUT (RGBA32F). Load and polarizer are uniforms, no per-frame
CPU stress solving. Select load/axis or animate; on mobile the two
disks stack. The offline CPU study produces a labeled clip. Optional
`python witness.py` uses Playwright and local Chromium
(MATTER_CHROMIUM_PATH) to render and verify center pixels with the
CPU reference and screen sizes. No GPU performance certification.

## Evidence

Six tests: tensor-axis wrap interpolation, point/finite-arc center closed-form agreement, unloaded
circumference traction-free, equilibrium away from the boundary,
Jones extrema and scale/independent quadrature. Full force center
principal difference 7.22142 MPa, Δ=2.81635 μm, sampled peak Δ=6.57891 μm.
A spectral quadrature refinement from 2 nm to 1 nm changes at most
3.0506e-5 linear sRGB units in the 8193-sample LUT. First attempted
official CIE data URL returned HTTP 404: deliberately used documented
analytic approximation instead, not claimed to be official CIE table.
Render 144 frames at 24 FPS; judge actual image separately from numerical
checks. The visual material is physically based but stylized, not
photographic or experimentally calibrated.

References:
- Ma and coauthors, Theoretical analysis and digital photoelastic measurement
  of circular disks subjected to partially distributed compressions,
  https://scholars.lib.ntu.edu.tw/server/api/core/bitstreams/8d5df83d-88fe-4ef1-bbf1-e244e0f92967/content
- Direct photoelastic ptychography on a compressed disk,
  https://pmc.ncbi.nlm.nih.gov/articles/PMC4973287/
- Phase measuring algorithm for isochromatics, Applied Optics 36 (1997),
  https://opg.optica.org/viewmedia.cfm?seq=0&uri=ao-36-32-8397
- Wyman, Sloan & Shirley, Simple Analytic Approximations to the CIE XYZ Color
  Matching Functions, JCGT 2(2) 2013, https://jcgt.org/published/0002/02/01/
