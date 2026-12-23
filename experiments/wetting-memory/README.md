# Wetting memory — contact-line pinning and adaptive cap morphs

Private independent Matter Engine experiment, 23 December 2026.
A droplet can end at a different shape after a volume cycle even when its
volume returns to the same initial value. Here the mechanism is contact
angle hysteresis at a solid surface. This is a quasi-static spherical-cap
constitutive model, not a measurement of any specific surface, full
Navier–Stokes flow, dynamic wetting law, evaporation solver, or microscopic
pinning simulation.

## Physical model

References: Barrio-Zhang et al., *Contact-Angle Hysteresis and Contact-Line
Friction on Slippery Liquid-like Surfaces*, Langmuir (2020),
https://pmc.ncbi.nlm.nih.gov/articles/PMC8016194/ (finite volume injection and
withdrawal experiment). Picknett and Bexon (1977), constant-area and
constant-angle modes, https://doi.org/10.1016/0021-9797(77)90396-4.
The thresholds below are synthetic, not values measured in those papers.

For cap base radius a, height h and contact angle theta, h=a tan(theta/2).
Volume V=pi h(3a²+h²)/6. Inverting the monotone cubic gives
h=2a sinh(asinh(3V/(pi a³))/3), stable throughout the tested positive sizes.
R=(a²+h²)/(2h), sphere center z=h-R, pressure jump 2 gamma/R.
At each volume the feasible base radii are
a(V,theta_adv) <= a <= a(V,theta_rec). Project the previously attained
radius onto this interval. On any monotone volume segment, projection from
its initial radius is exact and independent of intermediate frame sampling:
the contact line stays pinned until one bound is reached and then moves
at the corresponding constant contact angle. Reversals change which bound
is active; the history must preserve those turning points. There is no
inferred stick-slip dynamics or physically predicted injection speed.

Two identical normalized volume clocks: 0.080 → 0.360 → 0.080 microlitre
(3.6 s loading, .8 s hold, 3.1 s unloading, .5 s final hold); time is an illustrative
quasi-static drive. Both have Young angle 70°, surface tension .072 N/m.
Ideal reference receding=advancing=70°, pinned comparison 45°/100°.
Synthetic water-like density 1000 kg/m3 gives the maximum radius-based
Bond number .06894, consistent with an approximately capillary-dominated
regime but not a calculated gravity correction. At the exact 8 s endpoint
radii are .396888 and .488125 mm: 22.99% radius and 51.26% wetted-area
increase for the pinned model at identical final/initial volume.
The exact original volume is reached at 7.5 s and held for the last
half-second. The first cut ended on 0.083 µL at the last sampled frame
so it did not show the exact equality clearly. Revised only frames
106–191; 106 prefix frames per aspect reused. Four independently
recaptured prefix samples per aspect were pixel-identical.

Energy: F=gamma(A_lv−cos(theta_Y) A_sl), A_lv=pi(a²+h²),
A_sl=pi a². Pressure work integrates 2 gamma/R against dV (split at
depinning volume); irreversible work for a mobile line is gamma
(cos(theta_Y)−cos(theta_limit)) dA_sl. The model satisfies W=ΔF+D.
The hysteretic example dissipates 13.2110 nJ, with stored free energy
increase 3.7952 nJ and total pressure work 17.0062 nJ. The ideal reference
returns to its starting free energy with zero net work/dissipation.
Forty-eight independent randomized volume paths, signed changes and
reversals, cross-sectional quadrature and Brent root for cap height;
maximum relative volume error 1.5544e-15, height-ratio error 2.500e-13,
energy residual 8.272e-23 joule. These are numerical model checks,
not experimental accuracy.

## Geometry and material rendering

The browser uses two cheap analytic WebGL2 ray draws, no stored geometry
or external textures. Exact ray-sphere intersections clipped at substrate,
unpolarized Fresnel and Snell refraction (IOR 1.333), illustrative spectral
attenuation, two studio reflector approximations, at most two internal
interface encounters. Grid and initial gold footprint are sampled on the
substrate by actual refracted rays, not overlay painted on the drop.
The gold mark itself refracts, so its apparent image is not a measurement.
Absorption is illustrative, and surface illumination is not a full bidirectional
radiative transport or caustics solve. Two subpixel samples, possible residual
grid/edge aliasing. Independent scalar energy audit at five times and both
drops: all sampled in-demo rays transferred or exited within two encounters,
without an omitted-energy residual in that scalar audit. Negative control:
outside-demo 160° drop had mean remaining .00780/.00122/.00018 at 2/4/8
encounters; do not generalize two bounces. First optical pilot was grey
and stats overlapped the scene; improved contrast using stronger white strip
reflections, back/foreground gradient, and fixed measured DOM rectangle.
No synthetic particle noise or 3D volume simulation.

Closed cap geometry: 40 polar rings x 96 sectors, 3,938 vertices
(including duplicated base ring for a deliberate normal discontinuity),
7,680 triangles per cap. Exact curved normals, welded edge count two,
positive signed volumes. Tested 193 poses each. Direct triangulation
relative volume error <=.001158. For the GLB, choose morph samples
adaptively using both maximum position error and enclosed-volume error.
Initial position-only pruning achieved 30/34 morph targets, but relative
volume error reached .003771/.003182; rejected in favor of the tighter
dual criterion. Final 48/39 targets instead of 192+192, 77.34375% fewer
morph targets; maximum sampled coordinate error .000245 mm, volume
error .001964 (includes triangulation). Some histories cannot be compressed
at the requested tolerance; a unit test explicitly checks this.
Metre coordinates in glTF; one 8-second clip with two weights channels,
analytic normals as morph deltas, KHR_materials_transmission and IOR.
Actual GLTFLoader/AnimationMixer evaluated 1,520,068 vertex poses in
193 frame times across both objects, max position error .000245 mm,
volume error .001964, maximum interpolated normal direction error .07536°.
Actual WebGL render of imported asset, no GL errors. The shared consumer
must supply an environment and upscale the tiny model for viewing if
desired. No real target GPU throughput claim; software Chromium only.

## Reproduction

Python 3.12 stdlib scalar core; NumPy/SciPy for geometry and independent
validation. Run from this directory:
```sh
python3.12 -m unittest -v
OPENBLAS_NUM_THREADS=1 python3.12 verify.py
python3.12 geometry.py ../../deliver/Wetting-memory.glb ../../deliver/mesh.json
OPENBLAS_NUM_THREADS=1 python3.12 optics_budget.py ../../deliver/optics-budget.json
```
Place the experiment under work root experiments/wetting-memory, make deliver/
and browser/; copy pinned package.json, package-lock.json, capture.mjs and
check-glb.mjs into browser/. Install only the pinned existing free dependencies
using npm ci --ignore-scripts --no-audit --no-fund. Server:
```sh
python3.12 -m http.server 8766 --bind 127.0.0.1
PREVIEW=1 node browser/capture.mjs
node browser/capture.mjs
node browser/check-glb.mjs
# After changing only the tail, confirm cached prefix samples:
node browser/prefix-check.mjs
blender --background --factory-startup --disable-autoexec --threads 2 \
 --python-exit-code 1 --python experiments/wetting-memory/native.py -- deliver
# Optional second deliberately backlit calibration target:
blender --background --factory-startup --disable-autoexec --threads 2 \
 --python-exit-code 1 --python experiments/wetting-memory/native.py -- deliver backlit
```
Native Blender scene units are illustrative millimetre-sized display
coordinates, separate from metre-scaled GLB. All actual mesh writes and
float32 readbacks use identical cap parameters. Neither consumer repo nor
Matter main was touched. All local work cost $0.

### Native optical iteration

The initial native Cycles air-gapped dielectric above opaque metal tiles
rendered an excessively dark center. A luminous calibration target (board
and grid with explicit emitted radiance) alone did not cure this. A
small unintended air gap preserved an extra water/air interface at the
bottom, producing internal reflection instead of contact with the opaque
substrate. Tested a contact preview: set the actual plate surface to z=0,
put the analytic cap's flat base 0.0002 mm below it and the grid inlay
within 0.0001 mm of that plane. The plate terminates transmitted paths
before they exit into fictitious air. The offset is a rendering
intersection tolerance (<0.1% of the smallest displayed height), not
part of the physical model or the SI-scale GLB geometry. The preview
restored transmitted grid detail. Native variants remain distinct
reproducible optical witnesses, not a calibrated optical experiment.
Run the contact variant with the same Blender command and append
`contact` (or `contact preview` for a half-resolution 32-spp preview).

The scalar optical audit also estimates the base-bound ray energy that
would be above the water-to-air critical angle if a fictitious gap were
inserted. At the ten demo snapshots, 79.99–99.77% of the sampled
base-bound energy exceeded that 48.61° critical angle (including
91.06% and 99.77% at the peak-volume comparison). This is a diagnostic
of the idealized ray model, not a real photometric measurement. It
explains why merely brightening the target did not solve the dark
native render, and why checking actual optical boundary topology
before adjusting light intensity is useful beyond this example.

Peak-volume native fixed-camera crops within the two drops confirm the
visibility change: after backlighting but before contact correction,
median display luma was .1124/.0928 (0–1 encoded values); contact
correction yielded .4086/.3747. Grid lines became readable in both.
This is a fixed-crop display diagnostic, not radiometric calibration;
the actual final raw Cycles images still have visible sampling noise.
The two browser outputs are independently composed native FHD at
24 fps for 8 s, 192 distinct source and decoded frames per aspect.
Both load/withdraw and both deliberate holds are visible. In material
ROI 162/162 transitions change in landscape and 162/164 in portrait;
remaining differences include deliberate constant-volume holds, not
dropped animation frames. Inspected actual decoded contact sheets and
corrected final endpoint, and tested the mobile layout/pause/resume at
390×844. Median software screenshot captures 323/365 ms for initial
full pass, 379/379 ms for tail-only revision, two draw calls, uniform
readback error <2.98e-8 mm. Not physical GPU or phone FPS.

Actual Blender 4.3.2 CPU 1280×720, 128 spp, no denoising, two stills
per optical configuration. Original full process 253.596 s (303232 KiB
peak child RSS), luminous plate still with air gap 287.840 s (303500 KiB),
direct optical contact 254.196 s (303696 KiB). The contact correction
also restored the visible grid at the final equal-volume endpoint; raw
sample noise remains. Actual updated-clock foreach_get/set mesh
readback max 2.980e-8 mm across 193 poses for each cap; direct mesh
relative volume error <=.001158. Final accepted contact configuration
is on the final editable Blender file. Nine unit tests passed and source
compiled; no unsupported renderer skip claimed. Encoded video mean
SSIM .998359/.998321. Evidence includes the three-condition native
comparison sheet and final exact geometry proof. No user GPU benchmark,
no consumer promotion.
