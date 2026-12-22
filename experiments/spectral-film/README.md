# Thin-film optical witness (private)
Hypothesis: spectral quadrature and footprint averaging can replace RGB-primary
wavelength approximations at a predictable fixed lookup cost. The film is a
lossless air/dielectric/air layer, n=1.337, with s/p Fresnel amplitudes,
Airy multiple-interface interference, and a prescribed changing thickness.
The reflected intensity is normalized via an equal-energy illuminant and
the Wyman et al. CIE1931 analytic fit, diagonal XYZ white normalization,
and linear sRGB. This is NOT tabulated CIE data, D65 spectral illumination,
a thin-film drainage solver, full ray-traced bubble optics or a microfacet BRDF.
The sphere preview approximates propagation between front and rear membranes
as straight rays and neglects higher-order sphere-scale internal reflections.
Color negatives are clipped only at display; exposure fixed across candidates.
The 25 nm Gaussian thickness footprint is a hypothetical unresolved variance,
not estimated pixel derivatives. Nine Gauss-Hermite nodes are an approximation.
Reference is monochromatic Airy evaluation with 0.25 nm quadrature under the
same analytical CMF, not calibrated laboratory measurement.

Sources:
- Belcour & Barla, SIGGRAPH 2017, https://doi.org/10.1145/3072959.3073620
- Wyman, Sloan & Shirley, JCGT 2013, https://www.jcgt.org/published/0002/02/01/

Reproduce offline with Python numpy, scipy, Pillow, ffmpeg:
  OPENBLAS_NUM_THREADS=1 python bench.py
  OPENBLAS_NUM_THREADS=1 python render.py
  ffmpeg -framerate 16 -i compare-%03d.png -c:v libx264 -pix_fmt yuv420p compare.mp4

First 2 nm/1 nm maximum quadrature difference 0.00249 at grazing, rejected:
1 nm/0.5 nm max 0.0000752 on the grid; 0.5 nm/0.25 nm max 0.00000842.
Initial uniform grid: 24k seeded samples evaluated, reference time 0.861 s CPU; 641x193 RGB32F
LUT uses 1.48 MB per footprint. 1 nm bake 0.991 s; bilinear queries 0.00353 s.
Mean absolute component error 0.0000499 compared to reference vs
0.04222 using three wavelengths. Filtered table tested against same 1nm
quadrature+9-node Gaussian, not a higher-node independently converged reference.
This indicates a useful optics primitive, not GPU FPS or visual certification.
No changes to the approved cloud/liquid or public consumers. A GPU prototype
would require texture cost, sampling footprint and visual benchmark evaluation.
Additional 2,000 seeded footprint samples (mu>=0.01) comparing 9 and 25
Gauss-Hermite nodes: mean error 0.0000411, p99 0.000478, worst 0.03349.
The latter outlier is a genuine limitation; don't claim the filtered table
is converged everywhere. This candidate is a laboratory experiment only.

## Refinement and WebGL witness
The initial uniformly spaced LUT missed the sharp interference transition
near zero thickness and grazing incidence. Worst sampled absolute component
error 0.05292. Comparing four grids at identical memory, the 1.5-power grid
on both axes plus 0.25nm quadrature for mu<0.06 achieves mean 0.00003684,
p99 0.0002410, worst 0.002080 (25.4x smaller). A 2-power mu/thickness grid
reduces worst further to 0.001287 at higher mean error 0.00004848.
Chose 1.5 power based on mean/p99. No extra lookup storage. The three-wavelength
baseline mean 0.04222, p99 0.28875. Table query 3.32ms/24,000 samples vs
0.940s reference CPU calculation (not GPU performance). Unfiltered table
preferred for accuracy; filtered option remains an approximation.

To exercise the old capillary geometry under matched equal-energy neutral
studio light, run from experiments/spectral-film:
  python prepare_web.py
  python -m http.server 8767 --bind 127.0.0.1 --directory ..
  MATTER_CHROMIUM_PATH=/path/to/chromium python web_witness.py
The shader uses explicit bilinear texelFetch of RGB32F (no float-linear
extension), same existing capillary shape, no change to the existing code.
Each table is 1,484,556 bytes; two tables are loaded only in this private
test. Pure GPU raster draw of a full-screen triangle, no extra draw passes.
CPU still computes prescribed capillary mode normalization as in prior
experiment. No claim of GPU fluid simulation. First WebGL pass incorrectly
desaturated the transmitted interior while retaining colored background,
creating an artificial color discontinuity; discarded and corrected by
making the entire incident environment neutral for all three comparison modes.
Software SwiftShader 480² median draw+readback ~51 ms per frame in concurrent
capture test (not actual target GPU).

Final native repository-shaped fixture imported the prior capillary physics
from ../../capillary-optics/physics.mjs. Isolated, warmed, permuted 30 draws
per mode at 480² on SwiftShader: median synchronous draw/readback
31.9 / 32.4 / 32.8 ms (RGB / spectral / filtered) respectively. That is the
measured scope only; target mobile/desktop GPU unknown. Two decoded comparison
clips, CPU 48/48 unique native frames (16fps), WebGL 36/36 unique native frames
(12fps), 3 seconds each. Actual early/middle/end frames inspected.
The RGB estimate produces conspicuous yellow/magenta fringes; spectral method
changes their distribution and footprint makes them less saturated, but the
web sculpture still looks synthetic and hard-edged under the studio rig.
No promotion to the artistic benchmark or consumer integration. Preserve the
optical primitive and move on to physically driven film thickness/lighting
or another material instead of polishing the standalone shape endlessly.
