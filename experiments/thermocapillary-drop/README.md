# Thermocapillary migration: a moving droplet with resolved interior circulation

Independent Matter Engine experiment, isolated from main and the consumer repos. No external bills, assets, or deployment. Scientific model and optical presentation are separate. A temperature gradient changes interfacial tension and can generate motion even without gravity.

## Analytic physical model

At small Reynolds, thermal Péclet and capillary numbers, with an unbounded immiscible exterior, no gravity, negligible inertia/deformation/thermal convection, linear surface-tension dependence and spherical interface of radius R, the Young–Goldstein–Block drop speed along the imposed thermal axis is

`U = -2 σ_T G R k_ext / ((2 μ_ext + 3 μ_int)(2 k_ext + k_int))`.

Here G is the imposed temperature gradient, σ_T=dσ/dT, k thermal conductivities and μ shear viscosities. The interface temperature slope is `G_eff=3 k_ext G/(2k_ext+k_int)`. The flow inside a force-free drop, in its translating frame and nondimensional positions p=(x,y,z)/R and velocities u/U:

`u_i = (3/2)(xz, yz, 1-2(x²+y²)-z²)`.

Outside: `u_e = -(1+1/(2r³)) e_z + 3 z p/(2r⁵)`. This is the uniform far field plus source dipole, no Stokeslet. Inside streamfunction `ψ = 3/4 (x²+y²)(1-r²)`. Both velocity fields are divergence free; velocity matches at r=1, normal velocity there is zero in the moving frame, and the tangential stress jump is `-(3 μ_ext+4.5 μ_int) U sin(θ)/R = σ_T G_eff sin(θ)`. The model does not simulate a transient thermal startup, surfactant, inertial/slip walls, breakup, or turbulence. These are assumed ideal liquids, not a calibrated real material pair.

Parameters: R=.5mm, viscosities both .1 Pa s, conductivities both .15 W/(m K), exterior thermal diffusivity 1e-7 m²/s, density 1000 kg/m³, σ=.025 N/m, σ_T=-1e-4 N/(m K), G=100 K/m. U=6.66667 µm/s toward warmer side, Re=3.3333e-5, Pe=.033333, Ca=2.6667e-5. 2.45 model transit times R/U = 183.75 seconds; translation 1.225mm. Zero gradient yields exactly zero speed; reversing G reverses speed, and half G halves it. Dye transport is passive non-diffusive characteristic tracing, not the solution of a finite-diffusion advection equation. Shape remains spherical under the small-capillary-number approximation.

## Evidence and lessons

- RK4 against independent 2048-step reference with deterministic interior samples, convergence over 16,32,64,128 steps; forward and inverse map and streamfunction invariants checked. Boundary speed, no-penetration, centered finite-difference divergence and tangential stress balance at different viscosities/conductivities checked. See metrics.json and test_ygb.py.
- Two hypothetical smooth tracer concentration sheets are initialized once with finite spatial detail in material coordinates. At each state the **inverse physical flow** transports voxel centers backward; the initial scalar function is evaluated there. No per-frame reseeding, no generated noise deformation. Cubic grid 72→112→144 approximates the same flow; cyan sampled mass error is nonmonotonic because thin late-time layers alias. Maximum sampled drift at these grids is 1.60%, 0.313%, 0.399%. Gold max drift at 144 <0.00019%. All 121 discrete RG8 states have worst quantized drift 0.4041% cyan, 0.00473% gold. No renormalization/clamping of trajectories.
- First optical pilot looked like grey blobs. Rejected. Added sharper material-coordinate pigment modulation, two Snell interfaces, exact unpolarized dielectric Fresnel, refraction of the same background plane, spectral-like illustrative attenuation and local scattering approximation, two studio softboxes. These optical constants (illustrative IOR 1.29/1.48 and RGB attenuation) are not measured properties of the ideal hydrodynamic liquids.
- Late raw view showed concentric sampling rings. 192 samples with stable interleaved-gradient jitter reduced ray-sampling artifacts, but rings still remained from compressed voxel-level dye structure. An explicit display-only no-flux integer filter performs six synchronous antisymmetric neighbor exchanges, α=1/8 truncated toward zero, each cell keeps ≥1/4 of its own amount; integer per-channel mass stays exactly unchanged. It reduced visible rings but also blurred real features. **Do not use filtered data for scientific point queries.** Independent 40,000 point inverse-characteristic test at times 0/1.225/2.45 found worse RMSE after display filtering; for cyan at final it rose .0510→.0604, amber .00138→.00897. Retain raw data and document what was sacrificed. The optical view uses this optional filtered display; exact direct analytic slice proves the flow independently. No physical diffusion is claimed. The 3D optical view is still a lab visualization, not an established hero benchmark.
- The replay cutaway directly integrates inverse analytically prescribed velocity at each fragment with 128 RK4 steps, no 3D texture or filter for its dye. Contours are ψ, white probes advect with the same actual velocity; eight probe positions calculated CPU, final streamfunction max change 7.74e-11. Initial actual WebGL shader readback against CPU exposed a signed-zero/atan ambiguity on the negative meridian: at mid-state amber RMS .039149, max .644762. Explicit plane azimuth π for x<0, else 0 fixed that real error; no atan needed in an exact meridian. Final actual 256×256 WebGL readbacks at three states, 12,000 pixels each vs independent CPU 2048-step reference, maximum absolute error <.00200 (about half an 8-bit output level), all RMS <.000552. This is actual shader output, not a duplicated software calculation. Physics and optics remain distinct.

## Reproduction

Python 3.12, NumPy 2.3.5, SciPy 1.17.0; Node 24. Run locally:

```sh
OPENBLAS_NUM_THREADS=1 python3.12 -m unittest -v test_ygb test_filter
OPENBLAS_NUM_THREADS=1 python3.12 generate.py
OPENBLAS_NUM_THREADS=1 python3.12 filter_data.py
OPENBLAS_NUM_THREADS=1 python3.12 reconstruction_check.py
OPENBLAS_NUM_THREADS=1 python3.12 tracers.py
OPENBLAS_NUM_THREADS=1 python3.12 verify_replay.py
npm install --ignore-scripts --no-audit --no-fund three@0.180.0 @sparticuz/chromium@158.0.0 playwright@1.62.1
python3.12 -m http.server 8765 --bind 127.0.0.1
# second terminal: node browser-test.cjs; python3.12 diagnostic_check.py
# node capture.cjs --pilot; node capture.cjs
```

Data/filtered binary textures are generated locally, not in Git. `?raw` shows the unfiltered optical field. Viewer toggles gradient-off control, replay cross-section, pause, seek, and resume. Both desktop and mobile layouts composed independently. No sound: the physical demonstration is a silent small-scale fluid model.

Primary: Young, Goldstein, Block (1959), *The motion of bubbles in a vertical temperature gradient*, [JFM 6, 350–356](https://doi.org/10.1017/S0022112059000684), analytic tangential stress-driven creeping-flow derivation. [Haj-Hariri, Shi and Borhan (1994), NASA conference report](https://ntrs.nasa.gov/api/citations/19950008130/downloads/19950008130.pdf) on finite-Marangoni-number drop limitations. This experiment uses the low-Pe, low-Re analytic regime and no claim of quantitative agreement with a particular laboratory run.

Matched optical late-frame diagnostic (same shader, same camera, same 1280×720 sample): a 19,599-pixel interior compressed-dye ROI measured high-pass blue-minus-red chroma RMS .0122124 raw → .00261479 filtered (−78.59%). This measures removed spatial detail, not pure noise. The independent pointwise errors above got worse; the analytical cutaway therefore bypasses this display reconstruction. Low-grid and raw optical failures are retained in evidence. Six states (raw/filtered at t=0, midpoint, end) replayed byte-identically after final input guards. 12 unit tests passed. No claim that the optical layer is a simulation of real emission spectra or resolved dye diffusion.

## Actual final output

Optical view followed by an explicitly labeled co-moving cross-section replay, independent H/V. Native device scale 1.5, 1920×1080 / 1080×1920, 121 consecutive model states per view, 242 native pictures per format at 24 fps (10.083333 s); no interpolation or artificial holds. All 121 decoded pictures and interior crops in each view are unique. Min SSIM versus input PNG sequence .998390 H / .997894 V. Decoded full-timeline contact sheets and full-size sample frames inspected. Silent model demonstration. All zero-gradient canvas hashes at states 0/60/120 identical in both views and both formats. Browser control test on 390×844 passed pause, seek, gradient-off/on, cross-section toggle, resume, no overflow/GL/page errors. One WebGL draw call, 2 triangles, one 144³ RG8 texture in optical path (5,971,968 bytes per state); analytic cross-section directly integrates in shader and does not use a texture for its dye. Software Chromium capture incl data transfer/draw/PNG medians optical 662.95/594.52 ms H/V, analytical cutaway 222.98/279.12 ms. No target GPU FPS, no portfolio integration. This is a new material mechanism and validated analytical cutaway, but optical softness and streaming remain below the user's public hero benchmark.

After the local server starts, also run `node control-test.cjs > control-metrics.json` and `python3.12 conform.py`. See exact metrics and retained pilot failures. All outputs and measurements were produced locally on the cloud CPU; Blender/physical GPU not used. $0.
