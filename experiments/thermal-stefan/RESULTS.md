## Measured acceptance
- 9 tests passed on CPU, including analytic front and heat-equation controls, conservation, symmetry, monotonic fusion, actual VTK contour and refusal.
- Two exact zero-initial simulation passes produced identical numerical records after adding nonzero initial-enthalpy energy accounting.
- 144 snapshots (72 per thermal boundary condition), 288 native software WebGL panes across two separately composed layouts. 72 unique PNG captures for each case/layout. Software render + screenshot medians H uniform/asymmetric 356.1/624.9 ms, V 486.9/748.9 ms; up to 7 renderer-reported calls, 27,644 extracted mesh triangles. These are not displayed frame rates nor target GPU timings.
- Actual local Chromium UI: select asymmetric, scrub to 38, orbit, reset, run/pause at 39, emulated 390px viewport without horizontal overflow or GL errors.
- Final 6-second H/V videos, 144 decoded frames each at 24 fps, 1920×1080 / 1080×1920, decoded visual contact inspection. Numerical central section is visibly stepped at grid scale; no detail or free surface fabricated. Final high-precision label retains 99.9928% rather than rounding near-complete fusion to 100%.
- Open question: physical melt-fluid advection, optical fidelity, calibrated material data, target GPU and portfolio visual comparison. Do not integrate.
