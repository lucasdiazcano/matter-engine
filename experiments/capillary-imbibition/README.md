# Capillary invasion — independent, vented circular pores

**Private experimental lab only.** No package or consumer interface changed.
This is an idealized bundle of independent pores, not a resolved two-phase
Navier–Stokes solver or a connected network. The camera is an exploded
cutaway so all twelve fronts remain visible. It is not microscopy.

## Mathematical model

For a horizontal Newtonian liquid in a slowly tapered rigid tube (local radius
\(r(x)>0\), meniscus \(X(t)\)), the quasi-steady lubrication approximation
gives

\[
I(X)=\int_0^X r(s)^{-4}\,ds,\quad
\Delta p=2\gamma\cos\theta/r(X),\quad
Q=\frac{\pi\Delta p}{8\mu I(X)},\quad
\dot X=Q/(\pi r(X)^2).
\]

Thus the arrival time and filled volume are

\[
T(X)=\frac{4\mu}{\gamma\cos\theta}\int_0^X r(s)^3 I(s)\,ds,\qquad
V(X)=\pi\int_0^X r(s)^2\,ds.
\]

When radius is constant this is exactly the horizontal Washburn relation
\(X^2=\gamma r\cos\theta\,t/(2\mu)\). For a linear radius segment with
start radius \(a\), end radius \(b\) at partial distance \(s\),
\(I-I_0=s(a^2+ab+b^2)/(3a^3b^3)\) and
\(V-V_0=\pi s(a^2+ab+b^2)/3\).
The product \(r^3I\) is cubic within that segment; integrate it as a polynomial
and invert the strictly increasing cumulative time by bounded bisection.
This avoids both an initial explicit-Euler singularity and expensive nested
quadrature in the production path. Neither volume nor front is clipped except
once the front exits the modeled tube. Post-breakthrough flux is not simulated.

Fixed seed 902 generates twelve 6 mm profiles with gradual constrictions.
Each control has constant radius \(\sqrt{V_\mathrm{full}/(\pi L)}\): every
pore's **full volume** matches, not merely the total bundle volume. Illustrative
liquid parameters: \(\mu=.12\) Pa s, \(\gamma=.035\) N/m, \(\theta=30°\).
Assumed density 1000 kg/m³ for dimensionless estimates; maximum sampled
noninitial Re=.02453, Ca=.04829, geometric slope=.11256, Bond=.00659.
Air is vented; no entrapped gas, evaporation, crossflow, hysteresis, dynamic
contact angle, inertia, junction losses or snap-off. The (t=0) ideal
Washburn singularity is not a physical instantaneous velocity. At moderate
Ca the constant angle is a material-model limitation. Numerical agreement with
independent quadrature validates the equation implementation, not its physical
accuracy against a real porous sample.

## Primary sources

- E. W. Washburn (1921), [The Dynamics of Capillary Flow](https://doi.org/10.1103/PhysRev.17.273).
- Qin & van Brummelen (2019), [A dynamic pore-network model for spontaneous
  imbibition in porous media](https://doi.org/10.1016/j.advwatres.2019.103420).
  A pore-network extension is needed for connected pores; this simpler
  independent-bundle test does not reproduce that paper's meniscus rules.
- Malenica, Zhang & Angst (2024), [Towards improved understanding of spontaneous
  imbibition into dry porous media using pore-scale direct numerical
  simulations](https://doi.org/10.1016/j.advwatres.2024.104840). DNS reveals
  crossflow and contraction dynamics omitted here.

## Reproduce

The twelve-pore witness reaches 70.15% saturation while the matched-volume
control predicts 98.62% at 2.8386 s (28.46 percentage points). Its largest
front discrepancy is 2.182 mm. A 32-seed sweep found slower filling in 337
of 384 channels, but faster filling in 47: narrow throats do not make
all tapered channels slower. This is a synthetic parameter distribution,
not a universal frequency or experimental dataset.

Python 3.12 stdlib for the solver; NumPy/SciPy only for benchmark and export.
```sh
python3.12 -m unittest -v
python3.12 ensemble.py
OPENBLAS_NUM_THREADS=1 python3.12 benchmark.py
mkdir -p ../evidence
python3.12 export_glb.py
blender -b --factory-startup --disable-autoexec --threads 1 --python-exit-code 1 --python verify_glb_blender.py -- ../evidence/pore-bundle.glb
npm ci --ignore-scripts --no-audit --no-fund
python3.12 -m http.server 8769 --bind 127.0.0.1
# in another shell on same computer:
node browser-test.cjs
node capture.cjs
```
Use loopback browser only (no external visual service). The browser implements
actual clipped surfaces and moving front caps; colors are illustrative. Static
tube meshes are reused, independent of source time. The selected implementation
merges static geometry by material and instances the twelve caps. The benchmark
variants remain local and reversible. No interpolation of video
frames. Play/pause/seek are functional on a small mobile viewport. Two renderers
in the lab, not a one-draw-call hero. No target-device/GPU/fps claims.

Baseline pilot had overlapping rows and was rejected: all twelve channels were
not individually readable. The revised exploded layout keeps both samples at
the same scale and geometry; same liquid color, different numeric/caption
accent. Original geometry rewrote 2,426 vertices per pore per tick (24-sided comparison); final
geometry uses Three local clipping planes so fixed axial knots stay fixed and
there is no per-frame vertex upload. Static clipping alone did not reduce the desktop synchronous software
readback time (125 ms dynamic vs 129 ms static). Material batching and
instancing reduced real draw calls from 62 to 16 per pane, and median
readback time to about 124 ms on desktop, 97 ms on the emulated small screen
(vs 104 ms baseline). These timings include a one-pixel blocking readback
and are not real GPU FPS. The earlier finish-only timing did not reliably
wait for drawing and is not used as a performance claim.

Compared 8 actual frames per layout at full HD before/after batching:
maximum per-image mean RGB error 0.0000182 of 255 (horizontal) and 0.00000627
(vertical), at most two pixels differed by more than ten 8-bit levels.
A static-wall subtraction probe measured the wet fronts at 156 locations
across the two layouts (same result before/after merging): median 5.81 µm,
max 22.71 µm screen-projected error, including rasterization and thick marker.
Naive blue detection was rejected because it counted the dry gray-blue wall.

Run the comparison server on port 8770 with the same loopback settings, then
node compare-frames.cjs, node pixel-test.cjs, python3.12 measure_pixels.py static,
python3.12 measure_pixels.py merged and node compare-readback.cjs.

The GLB is a separate, closed, polygonal solid of the wet regions at the
maximum saturation discrepancy, using metres and exact source time metadata.
The display mesh approximates circular cross sections; it does not change the
numerical solver. Actual Blender 4.3.2 import validated all twelve meshes,
manifold edges and positive volume (max relative polygonal error ~0.161%).

## Result

See `metrics.json` and `validation.json` for the measured values, including
independent adaptive quadrature reference and actual browser/codec checks.
This is an experimental scientific visualization, not an approved replacement
for the portfolio's hero. Keep private and do not integrate until visual and
target GPU gates pass. No external paid operations.
