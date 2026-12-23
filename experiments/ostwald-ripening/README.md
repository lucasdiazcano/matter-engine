# Diffusion-limited Ostwald ripening witness

A separate, private experiment: dilute spherical inclusions in a rapidly equilibrated matrix. Smaller inclusions dissolve, larger inclusions grow without touching. No changes to the approved portfolio cloud or consumer engines.

## Physics
For the diffusion-limited quasistatic dilute approximation, the curvature-dependent equilibrium concentration at radius R is (c_s=c_\infty+B/R). Solving the radial Laplace equation around an isolated sphere yields a flux proportional to R(c_bulk-c_s). With constant dispersed phase volume, the critical radius is the arithmetic mean of the living radii. After choosing scale R0 and the corresponding time scale, the law is dr/dτ=(1/r)(1/rc−1/r). Integrate q=r³, so dq/dτ=3(r/rc−1). The living-particle sum of this derivative is zero. The area coordinate sum r² has derivative 2∑(1/rc−1/r)≤0 by Jensen's inequality. A monodisperse population is stationary. Finite populations need not follow the asymptotic infinite-population LSW size distribution or coarsening law.

The midpoint integrator restricts its midpoint to positive volumes, bisects the first zero-volume endpoint, records extinction, and restarts with the correct active set. No mass rescaling; only numerical roundoff at the extinction root is set to zero. Frames include each event, and volume-coordinate interpolation preserves mass. The centre positions are seeded illustrative display placements with nonoverlap at each sphere's maximum radius and extra projected separation of final survivors; they do not solve a spatial concentration field, flow, collisions, or nucleation. The display exaggerates the volume fraction to make the inclusions legible. No physical material parameter or elapsed seconds inferred.

Primary references:
- I. M. Lifshitz & V. V. Slyozov (1961), The kinetics of precipitation from supersaturated solid solutions, J. Phys. Chem. Solids 19, 35–50, DOI: 10.1016/0022-3697(61)90054-3.
- Pore-scale modelling of Ostwald ripening, Journal of Fluid Mechanics (2017): https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/porescale-modelling-of-ostwald-ripening/9F03741830ABE2A19D30C1593A819AEC, appendix A establishes the dilute mean-field assumptions.

## Rendering
A single instanced WebGL draw, nonzero radii only, actual model-coordinate scale; two-interface sphere refraction (IOR 1.333 as illustrative), Schlick entrance/exit reflection and spectral extinction against a procedural studio environment. The shader does not trace neighboring inclusions or cast shadows; tint encodes growth/dissolution rather than measured chemistry. The small diffuse term is a visualization proxy, not a closed radiative-transfer solution. First PBR pearl render and hard-panel variant were judged too plastic / harsh. Retained softened panel and background, no extra pass; independent Cycles still uses dielectric materials and actual scene lights (no claim of traced caustics; caustics disabled in the final still to reduce noise). GLB exported at τ=.6 as a static geometry witness with opaque display-color materials rather than falsely claiming glTF preserves the shader or dynamics.

## Reproduce
Pinned public packages: npm ci --ignore-scripts --no-audit --no-fund.
- node --test test.mjs (seeded dynamics, positivity, volume, area, event, convergence)
- mkdir -p ../evidence ../deliver; node export.mjs; OPENBLAS_NUM_THREADS=1 python3.12 verify.py (NumPy/SciPy independent event-driven DOP853)
- python3.12 -m http.server 8771 --bind 127.0.0.1 and node capture.mjs ../evidence/final (separate shell); append pilot for five timestamps. FHD landscape and portrait; separate mobile emulated. Chromium SwiftShader timings include screenshot transfer, not hardware FPS.
- blender --background --factory-startup --disable-autoexec --threads 3 --python-exit-code 1 --python export_asset.py (Blender 4.3.2 CPU, generates still + GLB)
- sh encode.sh; python3.12 verify_render.py (requires FFmpeg/FFprobe, Pillow, NumPy, SciPy)
- node probe.mjs via the same local server: exact live draw/triangle checks across eight times; python3.12 compare_naive.py for an explicit radius-step baseline.
- no paid services or hosted CI.
