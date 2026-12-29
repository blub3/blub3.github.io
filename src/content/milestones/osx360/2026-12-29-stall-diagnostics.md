---
date: "2026-12-29"
label: More precise GPU stall diagnostics merged
title: XenosGPU 0.0.6d15 distinguishes a busy ring from a stalled one
summary: "The merged driver reports a stall only when the GPU command read pointer stops moving for 150 ms while work is queued. A console test passed all nine checks, and 1,000 batches at each of three command sizes completed without loss."
status: "Console-tested · merged"
order: 2
source:
  label: "Read the driver merge and console test record"
  url: https://github.com/blub3/osx360-drivers/commit/90a9960f17e0c42a5cf126d9ce9c178d65f9ee09
---

No stall lines were reported while the ring continued moving under load, and the health check passed. The driver change improves diagnostics; the existing hang check and default boot archive remain unchanged.
