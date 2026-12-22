# Shared temporal endpoint cache: 22 Dec 2026

## Hypothesis and scope

At a fixed display clock, successive source intervals [i,i+1] and [i+1,i+2]
share one native field. Retain it instead of decoding, repacking and uploading
it again. Two resident slots keyed on dataset, grid size and source index,
plus explicit ordered sampler bindings. Each slot holds the RGBA16F
excitation/gradient texture and separate R16F recovery texture; the prior
combined RG16F recovery texture was reinterleaved and uploaded at every pair
change. Same two fields in the shader and same interpolation. No changes to
solver, topology, optical formula or palette. Four texture units instead of
three; equal resident logical texel bytes, no extra approximation. CPU retains
two decoded arrays per endpoint; cold replacement temporarily holds incoming
arrays (up to two more endpoints). The GPU implementation may allocate driver
storage, not measured. No changes to portfolio or Documentary Engine.

References: [WebGL 2 specification](https://registry.khronos.org/webgl/specs/latest/2.0/),
[Resource Timing Candidate Recommendation 2026-12-11](https://www.w3.org/TR/2026/CRD-resource-timing-20261211/).
The R16F/RED/HALF_FLOAT format is a standard WebGL2 texture; the same filtering
choice as the baseline is retained. Resource Timing transferSize is a browser
reported encoded-body-plus-fixed-header estimate, not a packet capture.

## Controlled A/B

Pinned baseline c9194abb282733f5ee5218ada71a435c44cc5725, local no-store HTTP.
Actual native 96³ Barkley solver re-created with 4020 float64 SSPRK2 steps,
31 source snapshots from t=6..12, then the same FP16 packing and 96-display
clock Flying Edges topology. No fabricated geometry or analytic substitute.
The raw-gradient baseline is the one used for the earlier stream benchmark,
not the later filtered-gradient cinematic rendering. Software Chromium ANGLE
SwiftShader. Desktop 960x540 and mobile **emulation** 390x844. No actual device.
Recorded body sizes by actual ArrayBuffer reads, Resource Timing separately,
and texImage3D typed-array payloads and JS call times. No new visual generation
or photorealism claim.

Across display samples 28–39 (five source intervals):

| Measurement | Pair-only baseline | Two endpoint slots |
|---|---:|---:|
| Field HTTP requests | 20 | 12 |
| Decoded field data | 88,473,600 B | 53,084,160 B |
| Texture upload input | 88,473,600 B | 53,084,160 B |
| Unchanged topology | 14,593,924 B | 14,593,924 B |
| Reported total transfer | 103,080,724 B | 67,688,884 B |
| Texture image calls | 15 | 12 |

Four independent forward runs (two each per layout, alternating order) match
the exact counts: 40% less field body and input upload, 34.34% less total
reported transfer. Cold first pair still needs both endpoints; warm same
frame needs zero field and topology bodies in both versions. Seek sequence
0,16,31,33,30,80,95,0 yielded 141,557,760 → 123,863,040 B field input
(12.5% reduction); distant jumps cannot reuse a missing endpoint; number of
texture calls actually grew 24→28 because recovery textures were split.

Frame pacing was a separate sequential requestAnimationFrame submission run
without PNG/synchronous readPixels during that timing path. Geometry and
texture loads still call gl.finish for correctness in the existing lab.
Forward desktop p95 rAF submission intervals 125–192 ms → 58–75 ms; mobile
emulated 116.6–116.7 → 58–67 ms. Warm medians 16.7 ms on both; cold first
submission times vary, see CACHE_RESULTS.json. These are callback/submission
intervals, not compositor presentation, GPU duration or physical FPS.
The synchronous draw/readback baseline in VALIDATION.md is not directly
comparable. No claim that this is now a viable live hero: ~68 MB for twelve
frames is still far too large, before real-device performance is measured.

## Correctness and resilience

- 20/20 actual comparison PNGs bit-identical across both layouts, verified
  decoded pixel equality, transformation-feedback bytes and triangle counts
  exactly matching for endpoints, fractions, reverse, jump and loop.
- 5/5 separate tet/ray mode/dataset switches bit-identical, including empty-to-
  birth event. Browser-injected short recovery HTTP body rejected; retry and
  serialized concurrent drawing recover with correct output.
- Six deterministic unit tests cover stationary, forward/reverse, jumps,
  dataset/size identity, validation, upload failure, abort/dispose and queue.
  Previously existing 11 Python geometry/codec tests pass.
- Two-slot cache never swaps sampler identities without ordering. Whole public
  lab render transactions serialize, failure does not poison queue. Dispose
  cancels endpoint requests, releases GPU resources and refuses new draws.
  Real context-loss restore requires new lab instance; no claim of seamless
  automatic restoration. Time, metadata, topology are not generally trusted
  external input; local experiment only.
- No hosted CI, remote model, paid resource or deployment. Private branch.
  Next: browser-native narrow-band/extraction to avoid shipping precomputed
  topology or a click-to-play witness, then target hardware. Preserve all
  existing approved materials. This optimization alone does not clear gate.

Reproduce using reproduce-cache.sh (requires baseline Git revision available,
local Python/NumPy/VTK, Node Playwright/Chromium, compiler). The original
reproduce.sh now includes the cache module and its tests. CACHE_RESULTS.json
contains observed values, per-sample hashes and actual raw field hashes.
