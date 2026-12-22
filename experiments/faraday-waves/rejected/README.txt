Two original measured shader candidates and two native Cycles images retained
as negative evidence. The native-trig shader uses native GLSL trigonometry;
triangle-jacobian uses range-reduced trigonometry but fragment derivatives
rather than the selected analytical differential. Candidate visual stages
precede the final bevel and ground. To reproduce, work on a separate copy of
the HTML and change its script source to the candidate, set mesh 128 if
needed, and use the state.json in the package. The old shader requires the
same play, seek, state, view, caustic controls in index.html and ignores newer
controls. Readback outputs were inspected using the independent oracle.
Native Cycles stills: noisy, overexposed specular regions; not selected for
final motion, not a pixel-matched real-time optical reference.
