---
date: "2026-12-27"
label: Full-screen GPU client path merged
title: XenosGPU 0.0.6d8 joins the main driver branch
summary: "The kernel driver's full-screen path passed console tests for client attachment, frame presentation, watchdog recovery and returning to the desktop when a client exits. It is merged into main and remains disabled by default."
status: "Console-tested · merged, opt-in"
order: 2
source:
  label: "Read the merge and test record"
  url: https://github.com/blub3/osx360-drivers/commit/9dfe51b045916dc2abc1def3528fea30c76cb209
---

The console also passed 16 of 16 checks with the feature disabled. Ten forced client exits recovered the desktop in the enabled test. The normal boot archive still contains XenosGPU 0.0.5; the application OpenGL renderer and larger ring remain experimental.
