# Scalar phase-grating witness

## Question, model and acceptance

Can a periodic, transparent phase screen redistribute *the same total incident
power* away from its undeviated beam, and can a crossed grating spatially
separate colors without invented rainbow tints or decorative particles?

For normal incidence, an ideal thin lossless phase screen of index contrast
n−1, period Λ, and sinusoidal relief amplitudes h_x,h_y has transmission

`t(x,y) = exp(i [m_x cos(2πx/Λ) + m_y cos(2πy/Λ)])`,
where `m_i=2π(n−1) h_i/λ`. This is a pure phase model, not a Fabry–Pérot,
Fresnel-interface or thick-grating/waveguide model. The paraxial Fourier-plane
field is the Fourier transform of the incident Gaussian amplitude times t.
Separable x/y profiles allow two 1D complex FFTs, with a product of intensities,
rather than allocating a full 4096² complex grid per wavelength. The Gaussian
amplitude exp[-(x/5Λ)²] suppresses truncation, with a finite periodic numerical
window of 128 periods, 32 samples per period, frequency spacing 1/128 periods⁻¹.
Parseval normalizes the integrated scalar power, not the peak brightness.

Jacobi–Anger gives isolated order weights J_m(m_x)² J_n(m_y)². Normal-incidence
direction cosines of the orders are (m λ/Λ, n λ/Λ); for the central horizontal
line the angle is asin(m λ/Λ). The coarse 20 μm period allows a paraxial scalar
witness; small high-angle corrections, polarization, multiple reflection,
evanescent modes, fabrication and real detector response are not modeled.
The three independent lines 450/532/633 nm have equal incident powers and
are incoherent with each other; their intensities add. Their display colors
are approximate RGB representatives, not CIE-integrated camera sensitivities.
No real measurement or physically exact color claim.

At phase amplitude 2.4048255577 rad, J0's first zero, the central order
disappears: this is not an opaque grating. With n=1.45 (assumed), the required
green (532 nm) height amplitude is about 0.45248 μm. The same amplitude at
other wavelengths has different phase retardation and order angles.
The 3D relief is exaggerated and lit schematically; the detector shows
numerically computed intensity, with fixed display compression. No visible
beam propagation through empty space is fabricated.

Criteria: 9 unit/contract tests; compare 123 parameter triples (41 depths ×
3 wavelengths), 4,182 integrated order weights with SciPy Bessel values;
independent 2D complex FFT for the crossed screen; Parseval residual;
real WebGL readback vs CPU including quantization; measure actual displayed
order centers; check mobile controls, absence of overflow/GL errors, inspect
native decoded horizontal and portrait captures. Geometry can be exported
at physical scale without baking fictitious vertex colors.

## Primary sources

- Harvey, Vernold, Krywonos, Thompson (1999), *Diffracted radiance: a
  fundamental quantity in nonparaxial scalar diffraction theory*,
  [Applied Optics 38, 6469](https://opg.optica.org/ao/abstract.cfm?uri=ao-38-31-6469),
  and 2000 errata listed there. Direction-cosine domain and limits of
  paraxial treatment; coarse sinusoidal grating order efficiencies.
- Ducharme, Cole, Ball, McMorran (2026), *Analytical one-dimensional phase
  gratings in scalar diffraction theory*,
  [JOSA A 43, 102](https://opg.optica.org/josaa/abstract.cfm?uri=josaa-43-1-102).
  Phase-profile Fourier transform and comparative sinusoidal order design.
  The experiment here is numerical and does not reproduce their electron
  diffraction apparatus. Sources consulted 2026-12-23.

## Reproduction (local, pinned)

On a supported local system, provision the pinned Node dependencies with
`npm ci --ignore-scripts`; no external inference or paid APIs. Python requires
NumPy, SciPy and Pillow for independent validation, not for interactive
browser model. Tested on Linux CPU/software WebGL, Chromium 158, Three 0.180.
No production GPU FPS, Mac, phone, consumer or cloud deployment validation.

```sh
npm test
mkdir -p evidence
node witness.mjs > evidence/model.json
OPENBLAS_NUM_THREADS=1 python verify.py evidence
python -m http.server 8768 --bind 127.0.0.1 &
pid=$!; trap 'kill "$pid" 2>/dev/null || true' EXIT
node capture.mjs evidence/final
node probe.mjs evidence/probes
python measure.py evidence/probes
blender -b --factory-startup --disable-autoexec --threads 2 \
  --python-exit-code 1 --python export_asset.py -- "$(realpath evidence)"
ffmpeg -framerate 24 -i evidence/final/H/%04d.png -c:v libx264 -crf 15 \
  -pix_fmt yuv420p -movflags +faststart evidence/H.mp4
```

Repeat final encode for V. Evidence contains native pixels, actual browser raw
buffer checks, independent spectral powers, physical-size mesh import and
decoded frames. The 3D material itself is a geometry demonstrator, not an
electromagnetic surface shader or a certified realistic glass appearance.

## Measured results (23 December)

The 4,182 independent Bessel comparisons agreed to 3.342e-14 absolute order
power; worst scalar power conservation residual 7.772e-14. A discarded
1024² independent FFT undersampled weak high orders (1.849e-9 max error);
2048² / 32 samples per period gave 5.552e-17 maximum absolute order error
against the separable analytic result. At 532 nm and amplitude 0.4524836 μm,
the scalar axial-order fraction is 1.665e-31 numerically, with ±1 each
0.2695141 and ±2 each 0.1864122. Flat screen axial fraction is ~1.
The first-order angles are 1.2893°, 1.5242°, 1.8137° for the three
wavelengths. Actual rendered peak centers (36 color/order probes in H/V)
had median 0.751 px and max 1.065 px discrepancy. The browser raw test uses
a separate 360² linear RGBA8 target; initial mistake applying the display DPR
to that viewport was caught and corrected. The final readback is within
quantization. Initial floating display geometry was replaced by closed
relief and subtler illumination.

Both final silent comparisons are 12 s, 24 fps, 288 native FHD browser
frames each; all 288 decoded frames distinct in each stream, actual relief
ROI changed in all 287 frame pairs. Minimum source-to-encode SSIM
.998591 H/.998537 V. Start, near-null and end states of both modes inspected
from decoded images. Real Chromium software capture, not target fps; no
GL or JS errors, responsive 390×844 control checks. Eight actual draw calls
including the relief/support/detector; render includes 52,764 triangles.
Two distinct closed physical-sized 140 μm square meshes (4 μm mean thickness,
period 20 μm) were exported to GLB and reimported in Blender 4.3.2, both
positive signed volume and manifold after welding coincident split vertices,
max relative volume discrepancy 5.36e-8. The GLB geometry is not an optical
shader. Full measurements and discarded candidates in results.json. $0.
