# Actual execution checks
- GNU C++20 compiled DEM/contact tests, custom renderer/optical tests with -Wall -Wextra -Werror; both test executables passed.
- Nine runs completed (smooth seed 42, rough seed 42, rough seed 43; low / high / high-halfdt each). State data, exact same sampled release state within each run, radius invariance, mass, quaternion norms and sampled energy checked by analyze.py. No non-finite values.
- Wide framing checked for all 183 solved shutter states per variant; all mobile spheres inside frame. Macro intentionally crops.
- Checked decoded horizontal and vertical: 84 frames each, exact 24fps, first 61 native solver frames and explicit final hold. Macro: 31 native frames, 24fps. Actual temporal image differences and frame timestamps in decoded-motion.json. Motion contact sheet and optical A/B reviewed; repaired overlapping title/labels in first horizontal composite and re-encoded.
- Independent Cycles 4.3.2 CPU 640² 96 spp image inspected. Previous exposure/finite-bed version rejected; final image corrected. No audio on these engineering witnesses.
- Local only; no GPU timing benchmark or photometric validation. No integration into consumers.
