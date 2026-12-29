---
date: "2026-12-28"
label: Application OpenGL and larger command ring merged
title: Application OpenGL and the expanded GPU command ring land in main
summary: "The application renderer and XenosGPU 0.0.6d14 are merged. The 64 KiB command ring, larger full-screen submissions and desktop presentation priority are available through opt-in settings. Three windowed Quake 3 demo runs on the console reached a median of 17.5 fps."
status: "Console-tested · merged, opt-in"
order: 1
source:
  label: "Read the integration and console test results"
  url: https://github.com/blub3/osx360-drivers/blob/c664f2681192e29738c620e679baa622450912f6/README.md#latest-milestones
---

The OpenGL plug-in is installed for a session, and the default boot still contains the earlier GPU drivers. The newer kernel driver also fixes allocation lifetime and rejects unauthorized full-screen attachment. XenosAccel 0.0.5d1 adds optional surface diagnostics. Its initial console test missed a health check due to a test-script fault, and a separate health check passed on the same boot.

Hands-on full-screen play on 28 December recorded 19.39 frames per second generated and 18.92 presented on Q3DM1. One of two starts failed to reach full-screen gameplay, so reliability and performance remain under test.
