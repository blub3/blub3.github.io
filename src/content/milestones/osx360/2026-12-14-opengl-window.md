---
date: "2026-12-14"
label: "OpenGL in a real window"
title: "The GPU driver draws its first OpenGL frames in a real window"
summary: "A test scene drew 8 of 14 frames on the GPU in a window, and all 14 pictures matched Apple’s software renderer."
status: "Console-tested · not in main"
order: 2
source:
  label: "Read the GPU driver plan and log"
  url: https://github.com/blub3/osx360-drivers/blob/main/docs/gpu-driver-plan.md
---

Chess drew 95 of 96 frames on the GPU but did not pass the picture check. 0.37% of the view differs by more than 8 levels, against a bound of 0.1%. It is not faster than Apple’s renderer yet.
