# Actual 22 Dec 2026 local evidence

Private experiment, $0, no hosted CI or portfolio/Documentary changes.
All results are from the local CPU VM with Chromium ANGLE Vulkan
SwiftShader (software). RESULTS.json contains exact numbers and
source-state SHA-256. The complete reproducible evidence is retained
separately from the private source tree.

## Geometry and topology

- Upstream actual native 96³ scalar run, float64 SSPRK2, 4,020 steps
  (13.34 s on 3 CPU threads). 31 snapshots at t=6–12; no new PDE claim.
- Conservative interval candidates independently contain every active
  tetrahedron checked at five times for 30 pairs at both 48³ and 96³,
  plus random-field thresholds and a manufactured birth event.
- Actual WebGL2 transform feedback: dynamic tetrahedron classification
  exactly matches CPU on translating sphere, empty-to-birth and
  sampled Barkley48 (maximum grid-coordinate difference 7.45e-6).
  Indexed edge vertex witnesses on native Barkley96 (133,069
  tetra vertices and 43,998 Flying Edges vertices at t=8.1)
  also match CPU, worst grid-coordinate discrepancy across all
  transform-feedback cases 1.83e-5. On t=8.1, every one of 43,998
  axis-edge codes from Flying Edges occurs in the tetrahedron set.
  Manufactured sphere radius agrees within stated tolerance; closed
  sphere connectivity verified separately. No fixed-topology morph.
- Native full-resolution Flying Edges output at all 96 display samples:
  61,828–132,192 triangles, no nonmanifold edges, no interior boundary
  edges, no near-zero triangles under the declared test tolerance.
  Outer grid cuts are expected. Tetrahedron exact ties were merged;
  some near-zero-area tetra triangles remain, so they are not certified
  for export or finite-element use. FE exact tie removal retained all
  nonzero display triangles. Maximum VTK point vs reconstructed edge
  distance 3.815e-6 grid units; scalar residual <5.97e-8 at FP16 baseline.
- Actual 96³ FP16 edge vertices can depart from the original Float32
  field by up to .0002423 in scalar value (observed), not exact
  unquantized continuum. Geometry is piecewise-reconstructed from
  spatial grid and linear temporal interpolation, not a converged
  continuous flow calculation.

## Comparative timing and visual result

Matched fixed camera, t=8.1, 96³ display field, 960×540 backing,
illustrative studio shading, median of 3 **draw + complete synchronous
RGBA readback** observations, warmed before each method. Upload and
topology generation not included. No claim of actual GPU FPS.

| Method | Submitted/output triangles | Median software draw+readback |
|---|---:|---:|
| Per-pixel fixed ray, 192 steps | 1 proxy | 3495.2 ms |
| Indexed tetrahedron | 263,712 | 240.3 ms |
| Indexed Flying Edges | 86,577 | 105.6 ms |

The full-field FE surface is ~33.1× faster in this measured stage,
with foreground mask IoU = .99677 against ray, mean absolute RGB
difference inside common foreground .346 on the 0–255 scale.
At 540×960, FE 105.1 ms vs ray 3119.7 ms. Dynamic all-candidate
tetrahedra were very slow (4089.4 ms at 480×270), despite one draw;
discard this approach as a default. The separate 48-step ray control
at 960×540 measured ~1154 ms median from two draws, compared to FE
105.6 ms in the prior run, but this is not the same matched session.
The ray loop is a simplified isosurface baseline, not the exact
portfolio's volumetric/multipath shader; raster MSAA and trilinear
ray sampling differ. No claims of universal speedup.

The 12-frame consecutive **stream** proof (native local HTTP, no PNG,
new topology request for each FE sample, new pair textures when needed)
measured FE median 132.55 ms including fetch/upload and synchronous
draw; fixed 48-step ray median 1009.0 ms in the same session.
Both fetched 88.47 MB of raw field data in 5 pair changes; FE
additionally fetched 14.59 MB topology. Topology precomputation is
not included; native VTK extraction median 3.105 ms and full local
encoding/defensive checks/I/O median 53.02 ms on 96³ across 96 frames.
Still too costly in software for a broadly enabled browser hero.

The full HD native 24 fps output shows a clean evolving folded
excitation surface, not the blurry volume from the prior trial.
Normal filtering removed visible lattice-patterned specular stripe
artifacts; 33³ manufactured sphere normal mean angle error was
.128° raw, .0935° at selected sigma .85. Geometry mask identical,
interior high-pass RMS 3.595→3.422 code values in the test capture.
This high-pass measure is merely diagnostic, not objective visual quality.
The material is an illustrative opaque display of thin film reflectance,
not real transparent tissue/plasma or coherent spectral colorimetry.

## Transport / exact selected isolevel

A compact 32-bit edge ID reduced the edge vertex buffer vs endpoint pair;
FE topology in 48 samples (96³) was 66.29 MB raw vs tetra 201.64 MB.
Per-frame independent deterministic gzip: 22.39 MB vs 68.44 MB.
A canonical unordered-triangle delta codec proved bit-exact triangle-set
recovery but was **worse** (FE 31.76 MB, median restore .0718 s in
Python). Do not adopt it. It discards winding and is not an oriented
mesh codec. Storing precalculated half gradient fields and auxiliary
recovery alone cost 152.25 MB gzip across 31 states, another blocker.
The native browser experiment is a local lab, not a ready streaming app.

Uniform 8-bit primary field quantization changed crossing sets (worst
recall .98929, worst p95 edge displacement .01297 voxels across six
source intervals at four times). Concave companding around .5 was
**worse** after temporal blending (recall .98266, p95 .02091), although
it compressed smaller. Do not replace the geometry baseline with it.

The new sign-preserving narrow-band codec, with exact half values for
all potentially crossing nodes of adjacent intervals, passed every
conservative support check and independent all-30-interval, 180
interpolated-time exact axis crossing comparisons for **both** u=.5
and v=.28 (zero differences relative to FP16 baseline). Manufactured
non-.5 thresholds also pass. Results relative to a fair compressed
half-primary + U8 auxiliary baseline:

| Field & halo | Bytes, 31 states | Change vs baseline |
|---|---:|---:|
| u=.5 baseline | 30,419,880 | — |
| u=.5 exact-edge halo0 | 21,220,208 | −30.24% |
| u=.5 halo2 | 27,781,460 | −8.67% |
| u=.5 halo4 | 33,045,182 | +8.63% |
| v=.28 baseline | 51,081,173 | — |
| v=.28 exact-edge halo0 | 21,464,038 | −57.98% |
| v=.28 halo4 | 34,155,037 | −33.14% |

Halo4 gives identical tested smoothed gradients at possible-edge nodes,
but can exceed the baseline byte count (u). The decoding uses a bounded
local gzip reader. Geometry is exact at the selected isolevel relative
to the **half** field, not the whole physical volume. A real browser
capture from the decoded narrow band at t=8.1 reused exactly the level
topology, produced identical 71,217 foreground pixels, and RGB MAE
.03855/255 (halo0), .03618 (halo2/4) over that foreground vs full half.
Auxiliary color is U8; gradients are approximated except the exact
checked halo region. This capture is one time point; no continuous
browser decoder/stream benchmark. Full raw half-field storage is still
needed for arbitrary levels without re-encoding.

## Artifacts and tests

11/11 focused Python tests, actual WebGL2 transform feedback, actual
GPU-program syntax/link and browser runs, Python compile, JS syntax,
shell syntax, exact source logs, tested static mesh audit. No paid
software, no remote model, no hosted workflow. Non-render-only tests
do not substitute for visual review: initial flat matte and striped
film control were rejected in favor of the filtered recovery-color
film display. Final H/V 1920×1080 and 1080×1920, 96 native sampled
frames each at exactly 24 fps / 4.000 s. All 192 decoded observations
distinct, actual mean frame-to-frame foreground change at least
5.02 RGB codes, max decode-vs-native foreground MAE 1.792/255.
Independent portrait composition, no central crop, no repeated holds,
no video interpolation, no audio. Both decoded contact sheets reviewed.
The 96-field source states are time-interpolated for the 96 display
samples; this is not 96 new solver integrations on the display clock.
No actual phone/Metal/WebGPU hardware tested.

Next: use the more compact **exact-geometry** packet in a local worker
and implement a bounded native/WASM or WebGPU indexed extraction
pipeline, measure full frame/latency, GPU target memory, delivery and
quality. Avoid the negative dynamic-tet and delta-code paths as defaults.
Preserve the approved cloud and all consumers until the target hardware
and aesthetic threshold are met.
