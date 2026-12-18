---
date: "2026-12-18"
label: "Artist artwork and Ambient rotation on macOS"
title: "Artist artwork can rotate while music plays"
summary: "The macOS development build shares cached artist images across the gallery, artist pages, and Listening Room. Listeners can pick a fixed image or let Ambient rotate through a collection."
status: "Tested development build · macOS"
source:
  label: "Read the artwork change and verification notes"
  url: https://github.com/blub3/huehuecoyotl/commit/59cb9989d7a93312d475bba2f84478e3c8e3428d
---

The team checked timed rotation, single-image and no-artwork fallbacks, and image selection across several window widths. This work is in the open [macOS pull request](https://github.com/blub3/huehuecoyotl/pull/230).
