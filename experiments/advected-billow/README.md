# Experimental advected billow: visual rejection recovery
This is a standalone research witness, not the main Matter Engine solver or a
published portfolio integration. The prior 20³ solver's transport is valid
but the visual result was rejected. A particle/analytic-vortex experiment
produced coherent curls, but a flat ribbon or dotted silhouette. We rejected
those candidates. This candidate instead starts from an authored multiscale
density, combines value + cellular distance noise on an ellipsoid union, and
transports that existing material using a continuous sequence of exact
coordinate shears. One shear is x'=x+a sin(k y+l z+phi), with the other two
coordinates unchanged, so det J=1. Compose the three axes in repeated blocks,
reverse/subtract in the inverse map. The deformation is controlled and
volume-preserving in continuous space; trilinear reconstruction and finite
domain cause measured small mass errors. This is not an evolving velocity
field from pressure, viscosity, or turbulent stress, and does not claim to
solve Navier–Stokes or represent real ink in water.
For related research (inspiration, not implemented algorithms): Bridson et al,
Curl-noise for procedural fluid flow (2007); Kim et al,
Wavelet Turbulence for Fluid Simulation (2008), https://www.cs.cornell.edu/~tedkim/WTURB/ .
A staged scattering approximation integrates Beer–Lambert extinction and
directional shadow taps with low-energy fill. The GPU witness renders a
fullscreen triangle with a single bounded density texture upload (RG8) and
one volume raymarch, no per-frame CPU field simulation. The texture sampling
accounts for its cell centers. The texture stores a synthetic initial
condition rather than pre-rendered frames. Four taps per light are a coarse
quadrature, not an accurate radiative-transfer solution. CPU offline and GPU
paths differ in illumination and sample resolution, so do not compare their
absolute pixel values as solver accuracy.
Run from this directory, with Python + NumPy + SciPy + Pillow:
  python generate_atlas.py
  node test.mjs
  node animate.mjs
The node scripts need Playwright and Chromium; set the executable path for
your system (the experiment used /tmp/chromium with SwiftShader). Node hosts
assets locally for tests. FFmpeg may encode frames/000.png...047.png at 24fps.
CPU witness: python flowmap.py; python animate.py.
Measured: N=192 CPU 48 frames, 720×720, 69.94s wall (software renderer);
maximum per-channel relative mass drift 3.99e-5, max boundary fraction
5.98e-7. N=144 quantized RG8 upload 5.97MB; input integrated-mass quantization
error about 0.112% per channel. Browser 420x420, 48 sampled time steps, each
decoded frame unique, zero GL errors, median synchronous software draw+readback
434ms. This is NOT interactive GPU performance: measure on actual target
hardware before integrating. Shadow-cache strides 2/3 introduced visible
banding (mean foreground absolute RGB error 4.85/10.03 of 255); reject.
The prototype is much more voluminous than the old fuzzy simulation, but
not the quality of a high-end fluid simulation. Next: tie the flow map to
resolved, time-varying velocity (or particle tracer transport) with detail
and conservation validation, optimize shadow traversal without banding,
validate real GPU performance and compare a same-camera animation to
approved portfolio. Do not merge into consumer projects until those gates.
