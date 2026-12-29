---
date: "2026-12-29"
label: Full-screen Quake 3 demo reaches 28–29 fps
title: The updated OpenGL renderer approaches 30 fps in the full-screen demo
summary: "The r53h application OpenGL plug-in merged into main. In a console test with experimental settings enabled, the full-screen Quake 3 built-in demo reached 28.2–29.0 frames per second."
status: "Console-tested · merged, opt-in"
order: 4
source:
  label: "Read the latest graphics test measurements"
  url: https://github.com/blub3/osx360-drivers/blob/c664f2681192e29738c620e679baa622450912f6/README.md#latest-milestones
---

The plug-in now recognizes when the kernel ends a full-screen attachment, and an experimental depth setting allowed the game's prompt to be drawn on the GPU. The three new settings are off by default. Live gameplay with those changes and a second full-screen attachment still require verification. The demo result is distinct from the 18.92 presented frames per second recorded during hands-on play on 28 December.
