# Validation, 2026-12-23

- 8 Node tests pass. Independent SciPy quadrature over 144 profiles / 3024
  velocities gives maximum velocity error normalized by peak 5.75834e-11
  and maximum relative flux error 1.43670e-9.
- Reference comparison Q_B/Q_N = 0.29716875 (70.283125% lower), maximum
  velocity 0.405 vs 2, plug radius 0.55. Exact model for these conditions.
- Three GLSL profiles (771 GPU output points) match CPU normalized velocity
  within 7.632e-6, within the 16-bit encoding quantization bound. GL errors 0.
  Initial 24-bit diagnostic failed at code max due float32 rounding; replaced
  with bounded 16-bit readback, verified again. No false pass.
- Actual browser film: two one-triangle volume passes, no external textures,
  384 distinct native Full HD frames, 192 each at 24 fps, exact 8 s. Every one
  of 191 decoded frame transitions changes each material-only ROI in both
  aspect ratios. SSIM source-to-H264 0.998937 H / 0.998948 V. No narration/audio
  in this technical witness. Checked decoded sheets and actual frame previews.
- Initial frame previews rejected for bright gray shell, overlap and radial
  banding. Darker cutaway, rail highlights, separate heading and graph zones,
  and a 128-sample integrator retained. Compared actual shader 48/128/256
  samples at same camera, t=2.4, full HD: RGB RMS vs 256 reference 2.86288
  and 0.116892 / 255, respectively (not an absolute ground truth). 128 is
  24.49x lower RMS than 48 on this ROI. Software synchronous timing was
  confounded by a concurrent CPU render; use only as a diagnostic, not a
  target-device speed claim. Full screenshot median 371 ms H / 571 ms V
  in SwiftShader. No GPU FPS or mobile-hardware performance inference.
- Mobile 390x844 actual browser confirmed pause/resume and no width overflow.
  Initial graph touched the tube; CSS revised and inspected again.
- Four closed dye-slab triangular meshes, 12,290 vertices / 24,576 triangles
  each, consistent orientation, positive volumes and 0.040155% error vs
  circular theoretical volume (polygon discretization). With Blender glTF
  export, max coordinate deviation 1.659e-7 and all four closed meshes.
- All source modules syntax checked; Python compileall passes.
- No hosted CI, no paid API. No consumers changed or deployed.

To reproduce visual convergence: copy flow.html, rheology.mjs and viewer.mjs
into evidence/convergence/q48, q128, q256; for each variant change the two
literal sample counts (/128.; and i<128) consistently. Serve that directory on
loopback port 8779; run node convergence.mjs, then python3.12 convergence.py.
The q256 image is a finer numerical comparison, not measured photography.
- Native Blender 4.3.2 / Cycles CPU 1280x720, 160 spp, render 150.58 s,
  peak RSS 350,884 KiB; actual frame inspected. More room around tube
  cutaways than 32 spp preview, but residual noise and glossy sculptural
  appearance remain. This is a geometry witness, not an accepted
  photographic material or a reason to promote the branch.
