# Temporal isosurface rasterization (experiment)

The recent field raymarcher showed sharpness loss and poor full-screen
software frame time. Hypothesis: a conservative active-tetrahedron list
computed across an interval plus WebGL2 vertex-shader edge interpolation
will render the same time-interpolated field at native spatial resolution
without per-pixel ray traversal. No change to the upstream PDE, portfolio
or existing ink/materials. No claim of hardware GPU FPS.

- Use a consistent six-tetra per cell decomposition and convex bounds
  across two snapshots. Prove no active tetra missed as time varies.
- Independently compare generated vertices via transform feedback against
  a CPU reference, including topology changes, finite positions and
  scalar-level residual. Check manufactured translating sphere and the
  solved 3D Barkley wave; do not fake a fixed-topology morph.
- Compare uniform fixed-step ray isosurface rendering at identical camera,
  viewport, field resolution and time with rasterized surface. Compare
  48 and 96 samples for same physical field; quantify image, level and
  memory differences, timing of actual completion and readback, and
  acknowledge different PL vs trilinear interpolation.
- Keep actual visual proof in native H/V and preserve negative outcomes.
  Shader/GL errors, discontinuities, rendering or geometry failures must
  be recorded. A single pass and correct geometry alone do not justify
  public integration if finish or target performance are inadequate.
