---
title: vBlub
slug: vblub
summary: A PowerPC Mac emulator and virtual machine manager written in Rust for modern x86-64 computers.
status: experimental
draft: false
category: Emulator
featuredOrder: 3
next:
  - title: Faster execution
    description: Improve instruction translation and graphics performance.
  - title: Parallel G4 processors
    description: Validate long-run disk stability and rendering with two CPUs.
  - title: USB devices
    description: Physical USB handover was tested on Linux and macOS hosts. The Linux manager path is integrated but disabled, with end-to-end guest trials still open.
  - title: Writable shared folders
    description: Prototype guest writes were tested with protection switched off. Safe write handling and isolation need to be verified before enabling the feature.
  - title: Platform testing
    description: Windows guest sessions and release packages remain open.
---

vBlub is in active development, with Power Mac G4 as its first emulated architecture.
