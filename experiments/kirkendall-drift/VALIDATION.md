# 2026-12-23 validation

8 unit tests passed (closed mass, maximum principle, decaying variance,
analytic equal-D Neumann mode, constant field, reversed species, marker
order, independent laboratory flux identity, face potential identity,
input/CFL rejection). Independent Fourier-space derivative of potential and
DOP853 solver, at actual marker coordinate by Fourier evaluation: three
cases × three finite-volume grids (128,256,512); RMS concentration error
at 512 no larger than 6.392e-6; maximum marker-position difference
0.00016411 model units vs spectral reference. Finite-volume final marker
±0.52140203196, independent ±0.52156613750, exactly zero for equal-D.
Maximum mass drift across 512-grid runs 1.333e-14; concentrations preserve
the initial [0.1,0.9] range (floating-point roundoff at endpoints).
9 reference comparisons show refinement decreases errors. No claims of
actual Cu-Zn kinetics, vacancy field, porosity, or material-specific
temperature. The first reference interpolated spectral gradients to marker;
improved by Fourier evaluation at the actual marker to remove that
interpolation ambiguity (original reference code preserved).

The visual witness uses actual composition data mapped into a synthetic
PBR finish. Native Blender 4.3.2 with 144 CPU Cycles samples, 1280×720,
render 103.837 s, peak RSS 326176 KiB. Both solid meshes have positive
volume 4.7157368 display units³; actual Blender float attributes read
back with zero error, marker location error 6.584e-9. GLB exports two
specimens (16416 verts, 32828 triangles each), two rings; all four welded
closed with positive volumes. Custom _MOLE_FRACTION_A measured against
independent interpolation max 4.595e-8; linear color max 1.888e-8; marker
x max 6.584e-9. Actual final still inspected.
Browser actual vertex data and color readback (not shader colorimetry)
max 2.981e-8 and marker coordinate math 5.56e-17; 10 draw calls per
specimen including visual apparatus, zero GL errors. Mobile 390×844
emulation tested pause/resume and no horizontal overflow. First candidate
headline and panel labels clipped; changed title/layout and reduced
overbright finish, checked again. Final native 384 full-HD WebGL software
capture frames, 192 each at 24 fps. Median screenshot 501.46 ms H and
489.65 ms V; not target GPU FPS. No target Mac/phone hardware claim.

Corrected the explanatory text from a potentially ambiguous "silver marker"
to "inert marker" after the geometry capture. Actual browser header bounds,
panel bounds and clock bounds were identical for both formats. Replaced only
the static lead text raster; verified every RGB pixel outside that rectangle
was identical for all 384 source frames. No geometry re-render. Original and
corrected header exemplars and scripts retained; final HTML already contains
the corrected wording. Exact 8 s H/V, 192 frames each; all 191 decoded
transitions changed material-only ROI for each specimen and aspect, excluding
text/graph. SSIM corrected source-to-H264 .998718 H / .998717 V. Actual
decoded sheets inspected. Silent scientific test clips, not mastered films.
No external expenditure, hosted CI, published content, or consumer changes.
