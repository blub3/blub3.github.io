---
date: "2026-12-29"
label: A longer memory-hold test for the extra RAM bank
title: OpenBIOS memory test can detect changes between repeated reads
summary: "The memory test on the experimental Tiger RAM branch can hold a pattern in memory and read it repeatedly. On a Power Mac G5, it passed a one-minute control and detected a deliberately altered word."
status: "Host-tested · experimental firmware branch"
order: 3
source:
  label: "Read the memory test commit and results"
  url: https://github.com/blub3/openbios/commit/eba83c373d17520c98ac5f60efd441496c1cadc5
---

The new mode is designed to detect changes that a quick write-and-read pass might miss. At this stage the new test has run on a G5 development computer. A run on the Xbox 360 with the extra bank enabled remains open.
