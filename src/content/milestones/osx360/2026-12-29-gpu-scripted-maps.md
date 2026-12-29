---
date: "2026-12-29"
label: Quake 3 demo reaches 37.8 fps in experimental tests
title: An opt-in renderer completes 49 scripted map tests
summary: "With two frames in flight, the r56b development renderer reached 37.7–37.8 fps in the built-in demo. A later three-processor test completed 49 scripted map runs, generating 33.47–35.02 frames per second across the two rounds."
status: "Console-tested · development branches"
order: 1
source:
  label: "Read the 49-map console test results"
  url: https://github.com/blub3/osx360-drivers/commit/8b5fa2f2ade91eb468b3e09284549401922aeb13
---

The [demo comparison](https://github.com/blub3/osx360-drivers/commit/9e9c104ffe00268d08644d5ebf41479eb31bf2fe) showed byte-identical pictures across the compared settings. The 49-map test reported zero watchdog lines, zero frames off the GPU and passing health checks throughout.

An earlier test on another boot stopped during its fourth map. Its cause is still unknown. The two-frame rendering path remains experimental, on development branches, and disabled in the default configuration.
