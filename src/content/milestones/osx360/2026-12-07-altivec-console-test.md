---
date: "2026-12-07"
label: "AltiVec emulation runs on the Xbox"
title: "Tiger runs with kernel AltiVec emulation on an Xbox 360"
summary: "On the experimental profile, Tiger ran for 889 seconds and counted 32.2 million emulated instructions with zero reported mismatches."
status: "Console-tested · experimental"
source:
  label: "Read the Xbox test summary"
  url: https://github.com/blub3/osx360-drivers/blob/de7e1a2f729595d6cea42a7fd47d76d1209362c1/README.md
---

The test driver emulates the 22 instruction forms that trap on the Xenon. The test profile enables this behavior explicitly.
