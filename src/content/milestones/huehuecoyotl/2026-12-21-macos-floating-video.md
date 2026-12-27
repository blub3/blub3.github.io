---
date: "2026-12-21"
label: macOS 3.2 beta 8 and unified video controls
title: One Floating Panel for native and libmpv video playback
summary: "The public macOS beta 8 gives AVPlayer and libmpv common playback controls and per-video renderer selection. On Intel, streamed and offline video passed playback, track selection, renderer switching and fullscreen tests."
status: "Published beta 8 · Intel-tested"
source:
  label: "Read the beta 8 verification and open checks"
  url: https://github.com/blub3/huehuecoyotl/pull/230#issuecomment-7904659607
---

Switching renderers on downloaded items preserved playback position and pause state. Both Intel and Apple Silicon slices of the DMG were verified; the app is ad hoc signed and has not been notarized. Native Apple Silicon playback, live SMB, AirPlay receiver playback and HDR still need verification on beta 8.
