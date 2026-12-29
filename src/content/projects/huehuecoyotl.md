---
title: Huehuecoyotl
slug: huehuecoyotl
summary: A desktop media center for films, shows, music and audiobooks from local folders and network shares.
status: active
draft: false
category: Desktop app
featuredOrder: 1
seo:
  title: "Huehuecoyotl – Media Center & Hi-Res Music Player"
  description: "Organize and play films, TV, music and audiobooks from local libraries, network shares and archives with Hi-Res audio. Windows, Linux and macOS beta."
  image:
    src: /social/huehuecoyotl.jpg
    alt: Huehuecoyotl desktop media center with the Home library and playback interface
  application:
    category: MultimediaApplication
    operatingSystems: [Windows, Linux]
images:
  - src: ../../assets/huehuecoyotl/meridian/home-library.png
    alt: Huehuecoyotl Home with items in progress, recently added titles and albums
downloads:
  version: 3.1.0
  windows: https://github.com/blub3/huehuecoyotl/releases/download/v3.1.0/Huehuecoyotl-3.1.0-windows-x64.zip
  linux: https://github.com/blub3/huehuecoyotl/releases/download/v3.1.0/io.github.blub3.Huehuecoyotl.flatpak
  releaseNotes: https://github.com/blub3/huehuecoyotl/releases/tag/v3.1.0
  macosBeta:
    version: "3.2 beta 8"
    dmg: https://github.com/blub3/huehuecoyotl/releases/download/v3.2.0-beta.8/Huehuecoyotl-3.2.0-b8-macOS-universal-adhoc.dmg
    checksum: https://github.com/blub3/huehuecoyotl/releases/download/v3.2.0-beta.8/Huehuecoyotl-3.2.0-b8-macOS-universal-adhoc.dmg.sha256
    installation: https://github.com/blub3/huehuecoyotl/blob/v3.2.0-beta.8/README.md#install-on-macos
    releaseNotes: https://github.com/blub3/huehuecoyotl/releases/tag/v3.2.0-beta.8
next:
  - title: Validate the macOS beta
    description: Beta 8 passed Intel tests. Native Apple Silicon launch and playback, live SMB, AirPlay receiver playback and disconnect, HDR, subtitle placement and the first-launch Gatekeeper flow still need checking. Notarization is also pending.
  - title: Sign the Windows package
    description: The portable Windows ZIP is unsigned. Package signing remains open.
---

Huehuecoyotl combines a Qt Quick interface, a Rust core and libmpv playback.
