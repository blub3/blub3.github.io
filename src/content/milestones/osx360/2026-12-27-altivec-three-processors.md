---
date: "2026-12-27"
label: AltiVec emulation on three processors
title: The 22 emulated vector instruction forms match the G5 reference
summary: "An experimental Tiger profile ran with three processors and kernel emulation for the 22 trapping AltiVec instruction forms. The emulated forms matched the G5 reference and kernel mismatch and refusal counters stayed at zero."
status: "Console-tested · experimental"
order: 3
source:
  label: "Read the AltiVec console test and limitations"
  url: https://github.com/blub3/osx360-drivers/blob/38a5f097c472977a8a1cee79a0a2d5dd1649f758/README.md
---

The Xenon's own estimate instructions still produced some differences. Announcing AltiVec to the system caused a text drawing benchmark to run 94.5 times slower. This profile stays out of the default boot, and a quieter vector configuration is planned for testing.
