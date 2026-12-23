# Validation — Dec 23 2026 / local CPU experiment
- Nine Node tests passed, none skipped. Thirty cases, three resolutions
  128/256/512, ten field ratios; independent SciPy Jacobi solution,
  continuous optical quadrature and 2,048-slice complex Jones product.
  At 512 intervals maximum angle error 4.9184e-9 rad, retardation error
  5.8564e-7 nm, transmission error 3.9536e-9. Over all 2,112 rendered
  cell states, independent angle max 4.911e-8 rad.
- Middle cell 3.6 µm, at b=.55 tilt=0 and optical retardation=720 nm,
  relative photopic Y=.602274. At b=1.223026, tilt49.18073°, R468.304 nm,
  Y=.253205; peak displayed field b=2.349878, tilt84.2348°, R186.026 nm,
  Y=.748210. Nonmonotonic transmission follows wavelength interference
  rather than arbitrary color cycling.
- Initial display RGB clipping introduced mean absolute linear luminance
  error .012339 and max .061730 across 2,112 cell states. Replaced it with
  luminance-preserving neutral-axis compression, max 2.221e-16 in float64.
  Display RGB remains an approximation and is not an exact spectral display.
- Initial optical layout 46 calls, director 27 calls. Batch same geometry
  and colors: 3 optical and 5 director draws, **zero changed RGBA bytes**
  in whole-pad WebGL readback at frame40. Director glyphs stay individually
  oriented; no claim of real target GPU speedup. Earlier glyph length
  caused false rod overlap; reduced to 9 sampled layer rows, corrected
  label precision and mobile composition.
- 384 final native software-WebGL FHD frames, 192 horizontal
  1920×1080 and 192 vertical 1080×1920, 24 fps, 8 s each. All 22 sampled
  optical centers per frame matched calculated sRGB bytes exactly,
  stored instance-axis error <=3.054e-8, GL errors zero. Encoded decoded
  native tile RGB max absolute 3/255 and mean 1.087/255;
  frozen reference mean 1.091/255. 102 of 191 consecutive frame pairs
  show >3-byte maximum change in the responsive tile colors. Intentional
  below-threshold and slow sweep endpoints remain static, not dropped frames.
  Native/source SSIM H .998841, V .998929. Independent mobile 390×844
  layout and actual pause, slider and resume; no real phone performance claim.
- Cycles 4.3.2 CPU, 1280×720 144 spp with no denoising. First native
  image clipped the top and platform and overexposed tiles; second
  trial only corrected gamut, final reframed camera and lowered tile
  specular component. Final 119.764 s, peak 306268 KiB.
  Actual native float tilt precision 8.154e-9 rad and pole axis error
  3.999e-7. GLB 71 closed positive primitives, 49,448 triangles total;
  216 connected director glyphs, 18,576 vertices/36,288 triangles,
  custom _DIRECTOR_TILT values read back, actual PCA axes max cross
  error 4.545e-7; static GLB loaded and rendered in browser at two poses
  with attribute intact and GL0. Static GLB uses 71 draws, not the 3+5
  draws of the separate optimized interactive witness.
- Inspected native candidate(s), final corrected still, GLB browser
  preview and decoded H/V sheets. Technical silent demos, not a narrated
  film, not an actual switching trajectory or calibrated optical device.
  No publishing, consumer modification, paid APIs or hosted CI.
