---
date: "2026-12-11"
label: "Accelerated desktop trial"
title: "The accelerated desktop passes its first test level"
summary: "On an Xbox 360 Slim, the experimental drivers handled 95.6% of updates fully on the GPU across the measured test scenes."
status: "Console-tested · experimental"
order: 1
source:
  label: "Read the Xbox test record"
  url: https://github.com/blub3/osx360-drivers/commit/a52188ef14bbcdb3a7fb008db4b7a2bffc2f436b
---

**Problem.** WindowServer needs to choose which work the GPU can handle without missing a refresh.

**What worked.** All five criteria passed with the drivers loaded by hand. Window moves of 800 × 600 or larger stayed on WindowServer’s own path.
