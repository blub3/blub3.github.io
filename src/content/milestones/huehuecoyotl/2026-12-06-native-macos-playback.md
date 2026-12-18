---
date: "2026-12-06"
label: "Native macOS library and playback"
title: "The macOS app scans a library and plays local and network video"
summary: "The development build reuses the Linux release's Rust scanner and catalog. It plays video through native AVKit controls or libmpv, which handles MKV."
status: "Tested development build · macOS"
source:
  label: "Read the macOS playback test notes"
  url: https://github.com/blub3/huehuecoyotl/pull/230
---

The test notes record local MP4 playback and chapter navigation, as well as an MKV streamed over SMB with audio-track switching and embedded and external subtitles.
