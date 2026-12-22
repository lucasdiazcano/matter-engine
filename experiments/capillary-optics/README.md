# Capillary optics witness
A second material experiment for Matter Engine, independent of the earlier
advected volume. Water drop and an illustrative thin film share a star-shaped
surface, animated by Rayleigh–Lamb mode frequency ratios
sqrt(l(l-1)(l+2)/8) for l=2,3,4 (NASA technical reference
https://ntrs.nasa.gov/api/citations/20210011992/downloads/SanSoucie%20-%20UAH%20Presentation.pdf).
Rendering time and amplitudes are intentionally artistic; this approximation
uses prescribed oscillation modes, not solved nonlinear capillary dynamics or
calibrated SI fluid parameters. The real spherical-harmonic polynomials define
a positive radial radius. Normalize via R=1/cuberoot(mean(f^3)) from spherical
quadrature, preserving enclosed volume. Independent 20,000-direction 121-time
witness relative volume error <9.30e-7, min/max radius .6514/1.3294.
Surface root bracketing and refinement, finite-difference normal, unpolarized
Fresnel, three approximate water IORs, double refraction, one internal bounce,
and Beer–Lambert absorption. The highlighted ring is an actual virtual
backdrop plane sampled by transmitted rays, not a drawing added to the
drop. The studio reflectors are procedural. Residual energy in rays that
remain trapped after two exits is not counted; small glancing errors possible.
Film mode is a symmetric air/water/air interference model sampled at three
wavelengths, not full spectrum or full two-surface bubble optics. Thickness
varies spatially but is not a solved drainage process. See Belcour & Barla
(2017), DOI 10.1145/3072959.3073620 for spectral production methods.
One full-screen WebGL2 triangle; no model/texture assets. Pointer moves key
light. Controls: open index.html served over HTTP with ?live=1; 1 = water,
2 = film, Space = pause/play; use ?low=1 or ?hq=1 for render resolution.
The test path is fixed time. 
Tests: node test-physics.mjs (volume and bound); node witness.mjs (8 real
frames at 640² and light movement), node hq.mjs (1280² framebuffer / 960²
capture), node motion.mjs (96 real frames), node live-test.mjs (256² live,
pause, and material toggle). Requires Playwright-core, Chromium; set
MATTER_CHROMIUM_PATH to your executable (default test environment /tmp/chromium).
Live screenshot tests verified motion, pause stability and material change.
Decoded two 2-second 24fps 48-frame recordings; each has 48 unique frames
and zero GL errors. Concurrent software draw+readback probe median 182.6ms
water /116.35ms film on Linux, not real hardware FPS; no paid resources.
Not integrated into portfolio, doc engine or default lab. Optimizing the
tracing, more physically accurate phase boundaries/film drainage, and hardware
evaluation are future stages. Actual stills and video retained externally.
