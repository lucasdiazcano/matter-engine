# Temporal isosurface reconstruction

An independent Matter Engine experiment, motivated by the rejected reactive
portfolio trial. That trial displayed solved Barkley fields using a coarse
48³ texture and ray marching. This experiment asks whether actual
time-varying level geometry can be sharper and cheaper to **display**.
No consumer or default library changed.

## Physical input and rendering contract

The pinned parent experiment `experiments/excitable-scroll` at
`e34a1e1cb455e7855f19996bd405e40825ac29ec` supplies two dimensionless
Barkley fields (u = excitation, v = recovery), solved at 96³ with SSPRK2
float64, 7-point Laplacian, no flux x/y and periodic z. This witness uses
the actual preceding 12-model-unit run (61 snapshots; 4,020 integration
steps), and displays the 31 source snapshots at t=6–12 every .2 unit.
It does **not** rerun an unrelated motion recipe, model a particular
chemical, claim a physical film exists, or solve the PDE in the browser.
It linearly interpolates the stored field at a declared sample time, then
extracts its current u=.5 level set. A spherical optical window hides
the finite simulation box for the comparison (not a new PDE boundary).
A full-box render is retained for inspection.

### 1. Conservative time interval and dynamic tetrahedra

Let sampled scalar at node j be
\(s_j(\alpha)=(1-\alpha)s^0_j+\alpha s^1_j\), in a fixed Freudenthal
six-tetrahedron grid decomposition. All interpolated tetra values are
convex combinations of the eight endpoint values. A tetrahedron can
cross level L only if their minimum is below L and their maximum is at
least L. This gives a conservative active list for the entire interval.

At crossing edge (a,b), the vertex is
\(p=(1-w)p_a+wp_b\), \(w=(L-s_a)/(s_b-s_a)\).
Classification and intersection run in a WebGL2 vertex shader; topology
can change during the interval. No fixed topology morph or static GLB.
The GPU output is checked by transform feedback against an independent
CPU reference. The alternative, indexed tetrahedra, regenerates a unique
lattice-edge topology at each declared display time and fetches only
actual vertices. It merges exact level ties at lattice nodes (removing
zero-area repeated-index triangles).

Primary references: [Doi & Koide (1991), tetrahedral isosurfaces](https://globals.ieice.org/en_transactions/information/10.1587/e74-d_1_214/_p);
[GPU extraction from structured grids, Eurographics 2005](https://diglib.eg.org/items/31602dab-ca10-4b02-bfca-50dbf8d5362f).
The six-tetrahedron piecewise-linear interpolation is not identical to
trilinear cube interpolation.

### 2. Indexed Flying Edges alternative

We found the naive dynamic tetrahedron path too expensive. A separate
local VTK 9.3.1 [Flying Edges](https://doi.org/10.1109/LDAV.2015.7348069)
extractor generates a cube-based surface on the interpolated field
at each actual display sample. It produces axis-aligned edge crossings
with far fewer triangles than the tetrahedral split. We encode *which
lattice edge* a VTK vertex belongs to, not its rounded XYZ. An edge ID
packs the base grid node and three positive-direction bits; 0 denotes
an exact lattice-node tie. The vertex shader reconstructs its position
from the two native states with the same interpolation clock.

Indices are pinned to the specific display sample: they must not be
reused when topology changes. Current browser proof uses precomputed
topology sequences, not a browser-native Flying Edges solver. VTK is
already installed in the local experiment environment, not added to the
Matter Engine runtime. One indexed draw with native per-pixel raster
coverage, smooth gradient-based normals, and no per-pixel surface
ray loop. Neither dynamic tetrahedra nor the indexed alternatives
claim to be a volume renderer for clouds/plasma.

### 3. Threshold-preserving narrow-band storage

Uniform 8-bit and concave companded 8-bit scalar quantization both move
some axis crossings and change crossing sets during temporal
interpolation. Instead, for every source-snapshot pair, conservatively
mark the nodes of every axis edge that might cross L. Each source
snapshot stores the union of the masks of its adjacent intervals.

For marked nodes we retain exact FP16 baseline scalar values, for
unmarked nodes a threshold-sign-preserving 8-bit encoding. Codes 0–127
always decode strictly below L, codes 128–255 at or above L. The threshold
is carried in a bounded versioned compressed packet along with a bitmask,
half samples on the mask and an auxiliary 8-bit field.

**Guarantee relative to the selected half-precision baseline:** every
possibly crossing axis edge has both exact endpoints at both times.
Every other edge has all four values on one invariant side of L, and
the quantizer retains that side. Consequently the crossing set and
its edge interpolation positions are identical for any alpha in a
covered interval. Non-crossing cube corners keep their classification,
so the same sign-based Flying Edges cases can be reconstructed. This
does not recover the original Float32 PDE values or guarantee a
particular ambiguity-decider using off-edge scalar magnitudes. It also
does not provide an exact volume reconstruction. We validate two
actual fields, u=.5 and v=.28, plus manufactured random thresholds.

Optical gradient reconstruction benefits from a spatial halo around
preserved nodes. Halo 4 gives exact tested Gaussian-filter-plus-gradient
values at possible edge nodes, but costs more and can lose the storage
advantage. The hybrid packet currently has a local Python decoder, not
a browser-native streamed production format.

### 4. Optical presentation

The matched benchmark uses the same local illumination, scalar-driven
color, camera, field and angle across methods. For the final clips we
map recovery to a thin dielectric film thickness (155–565 nm) and use
a symmetric air-film-air coherent reflectance:
\(R=(2r^2(1-\cos\phi))/((1-r^2)^2+2r^2(1-\cos\phi))\),
\(\phi=4\pi n d\cos\theta_1/\lambda\); the s and p polarizations are
averaged and R+T=1 for a lossless film. Three wavelengths are an
illustrative RGB proxy, not spectral colorimetry or actual volume
refraction. See primary experimental [thin-film reflectometry](https://www.mdpi.com/1424-8220/23/11/5326)
and [ellipsometry formulation](https://pmc.ncbi.nlm.nih.gov/articles/PMC6592382/).
Actual field-derived recovery changes the optical display; no arbitrary
rotation is added to the evolving sculpture. Optical gradients are
filtered at sigma=.85 lattice samples to suppress the visible
grid-patterned highlight, preserving the exact scalar geometry.
This is explicitly an optical normal reconstruction, not alteration
of the PDE.

## Run

```sh
# Optional exact existing solver snapshots; otherwise compile pinned parent.
bash experiments/temporal-isosurface/reproduce.sh /tmp/new-iso-proof [snapshot-directory]
```

Requires a local C++20/OpenMP compiler, Python 3.12 with NumPy, SciPy,
VTK and Pillow, FFmpeg, Node and local Playwright / Chromium. No hosted
provider or service. When Playwright is not installed in the checkout,
set PLAYWRIGHT_PATH to the existing module and CHROMIUM to a local
browser executable. The script only serves a temporary localhost lab
and refuses a nonempty output directory. Expect roughly 2 GiB scratch
for data, native H/V frames and proof; generated arrays are not
committed. Observed timings will vary. Do not claim GPU performance
from SwiftShader, and do not deploy to the portfolio from this script.

## Shared-endpoint transport follow-up

See [CACHE_VALIDATION.md](CACHE_VALIDATION.md) for the two-slot cache,
bit-exact image and geometry comparisons, resource timings and remaining
integration gate. Run `reproduce-cache.sh NEW_OUTPUT_DIR` for the isolated
A/B. It uses the identical prior solver and baseline revision, without
changing either consumer. Prior VALIDATION.md retains its historical results.
