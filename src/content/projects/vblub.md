---
title: vBlub
slug: vblub
summary: A PowerPC Mac emulator and virtual machine manager written in Rust for modern x86-64 computers.
status: experimental
draft: false
category: Emulator
featuredOrder: 3
repositories:
  - label: GitHub source
    url: https://github.com/blub3/vBlub
downloads:
  version: "1.0 beta 1"
  windows: https://github.com/blub3/vBlub/releases/download/v1.0.0-beta.1/vBlub-1.0.0-beta.1-windows-x86_64.zip
  linux: https://github.com/blub3/vBlub/releases/download/v1.0.0-beta.1/vBlub-1.0.0-beta.1-linux-x86_64.tar.gz
  macos: https://github.com/blub3/vBlub/releases/download/v1.0.0-beta.1/vBlub-1.0.0-beta.1-macos-x86_64.zip
  checksum: https://github.com/blub3/vBlub/releases/download/v1.0.0-beta.1/SHA256SUMS
  installation: https://github.com/blub3/vBlub/blob/v1.0.0-beta.1/docs/RELEASE-1.0.md#installing
  releaseNotes: https://github.com/blub3/vBlub/releases/tag/v1.0.0-beta.1
next:
  - title: Faster execution
    description: Improve instruction translation and graphics performance.
  - title: Parallel G4 processors
    description: Validate long-run disk stability and rendering with two CPUs.
  - title: USB devices
    description: A physical FAT32 USB stick was tested for reading and writing from Leopard on Linux Mint. Other storage devices, desktops, classic Mac OS and other USB device classes remain open.
  - title: Platform testing
    description: The first beta packages are published. Windows guest installation, longer sessions, additional hardware configurations and package signing remain open.
  - title: Broader game compatibility
    description: Quake III Arena has been played by hand on Linux and Windows. More titles, graphics configurations and performance tests remain open.
---

vBlub is in active development, with Power Mac G4 as its first emulated architecture. The first public beta is available under the Apache 2.0 licence for x86-64 Linux, Windows and Intel macOS.
