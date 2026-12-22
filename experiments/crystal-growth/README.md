# Ice crystal growth: hexagonal diffusion/attachment witness
A new solid phase study, separate from capillary liquid and volumetric gas.
The model is a direct implementation in NumPy of the simple 2D local
cellular rule described by Clifford A. Reiter, Chaos Solitons & Fractals 23
(2005) 1111–1119, DOI 10.1016/j.chaos.2004.06.071, author's model description
https://webbox.lafayette.edu/~reiterc/mvp/sfn/index.html.
Ice is threshold s>=1. Ice and neighbors retain mass and receive gamma,
mobile field is zeroed at receptive cells, then diffuses with weights
1/2 center and 1/12 at each of six axial hex-lattice neighbors. Circular
edge holds background beta. This models qualitative morphologies,
not real vapor thermodynamics, calibrated mass conservation, or 3D growth.
Record the first freezing iteration of each cell, so animation shows
actual deposition history, not a radial mask reveal.
Four parameter combinations tested on same domain, seed and stop radius:
(.35,.0001) 6223 cells / 3266 iterations; (.4,.001) 9343 / 2166;
(.4,.002) 11173 / 2067; (.8,.002) 9313 / 209. All preserved ice monotonicity
and exact 60-degree axial-mask rotation at the tested resolution; no-growth
control beta=gamma=0, 30 steps retained the seed alone. 3 tests passed.
Two of the simulated habits are converted to a 512² signed-distance atlas
using nearest actual hexagonal cell, Euclidean distance transform and a
small Gaussian field regularization; every visual mask retains IoU >=.90
with the source footprint. Age affects stylized local depth. A 3D beveled
extrusion of that 2D footprint is the geometry, not fully three-dimensional
microscopic ice growth. WebGL2 traces the surface through a slab; actual
surface normals, Fresnel, refracted ray exiting thin ice, attenuation
and a stylized frost scattering term. Pointer changes pitch/yaw. Reflector
positions are procedural, not an HDR photograph.
Actual browser software 640² (48 frames per variant, 96 draws), zero GL
errors; encoded combined 48 frames all distinct. Median synchronous
software draw+readback about 29/32 ms; not a hardware FPS claim. 1280²
framebuffer stills at 960² export. Live playback at 256² verified
progress, pause/restart and habit switching. Prototype caches generated
atlases (48 MiB per habit); source artifact only is committed. Need
on-demand/gpu distance-field generation and true 3D thermodynamics before
production promotion, no paid resources.
Run in folder:
  python snow.py
  python -m unittest test_growth -v
  python atlas.py
  node witness.mjs
  node motion.mjs
  node live-test.mjs
Dependencies Python NumPy, SciPy, Pillow and repo's @playwright/test;
set MATTER_CHROMIUM_PATH to the browser binary. Serve locally and open
index.html?live=1 (1/2 = habit, Space pause, R restart, pointer rotation).
This is a research lab, not an integration in portfolio/Documentary.
