# One-dimensional consolidation witness

**Scope.** Reusable, local, linear small-strain, fully saturated, laterally confined column; instantaneous uniform load, constant compressibility and diffusivity (optionally piecewise diffusivity at fixed storage). This is not a calibrated clay sample, grain-scale DEM, transient hydraulic experiment, or finite-strain model. A geometrical displacement multiplier of 3 is displayed on-screen (physical ultimate strain = 4%). The small surface grains are static material markers advected with the computed layer deformation. Pressure is encoded with synthetic colors; the gauges display integrated escaped volume in normalized units. Time T = cv t/H², independent of movie duration.

## Physics and experiment
With positive compressive stress and uniform total load, excess pressure u satisfies u_t = (D u_x)_x. Effective stress increment = 1-u; local axial strain = epsilon_inf(1-u). Initially u=1, top boundary drained u=0. Compare identical columns with impermeable bottom (zero flux) and drained bottom (u=0). The pressure cell averages use harmonic face diffusivity, half-cell boundary distances, a symmetric tridiagonal finite-volume operator A, and u(t)=Q exp(t Lambda) Q^T 1. Cumulative drainage is integrated exactly for A using expm1(t Lambda)/Lambda. The sum of stored pressure and total drained fraction is conserved without clamping. Physical deformation follows the spatial integral of effective stress; the same drainage governs the measuring reservoirs. The 3D browser rendering is independent of Blender's static pressure-coded asset.

Analytical comparisons: homogeneous single drain cosine half-integer modes; double drain odd sine modes, exact cell averages. Independent scipy.linalg.expm for a two-layer diffusivity case. Tests also cover positivity, monotone consolidation, drained-volume conservation, geometry and invalid input. T90 is ~0.84809 vs ~0.21203, a ratio of nearly four because the longest drainage path is halved. No claim of universality for nonlinear, heterogeneous, unsaturated or large-strain materials.

Sources (retrieved 2026-12-23):
- B.E. Lofgren, USGS Professional Paper 600-B, p. B221, 1968, describes drainage and load transfer in stressed fine-grained aquitards. https://pubs.usgs.gov/pp/0600b/report.pdf#page=226
- Experimental insights into consolidation rates during one-dimensional loading with special reference to excess pore water pressure (Acta Geotechnica, 2020), governing equation and assumptions. https://doi.org/10.1007/s11440-020-01042-3

## Reproduction
Python 3.12, NumPy 2.3.5, SciPy 1.17.0. From this directory:
```sh
mkdir -p ../browser ../evidence ../deliver
OPENBLAS_NUM_THREADS=1 python3.12 -m unittest -v
OPENBLAS_NUM_THREADS=1 python3.12 benchmark.py
blender --background --factory-startup --disable-autoexec --threads 3 --python-exit-code 1 --python native.py
python3.12 verify.py
```
In browser/ install pinned Three.js/Playwright/Chromium with npm ci --ignore-scripts (only if not already available), then serve locally and run capture.mjs and audit.mjs at their specified ports. glbcheck.mjs uses a symlink or copy of the generated asset in browser/. FFmpeg encodes 192 native frames in each orientation at 24 fps. The interactive browser is software-tested, not target-GPU certified. No network provider, no paid services, no published consumer integrations.

### Findings and limitations
The first browser composition overlaid labels on the samples, so the cameras, labels, background and grain sizes were corrected. Portrait was re-rendered to keep the graph clear of the upper pistons. The initial native cylinder cap normals created false pillowy bands and the gauges lacked vessels; sharp edge normals and gauge envelopes resolved those issues. Native gauge glass remains noisy with CPU Cycles and no denoising. This is a technical demonstration and not an artistic or photorealistic benchmark. It should not replace the portfolio cloud, and no consumer integration is authorized until independently validated on target hardware.
