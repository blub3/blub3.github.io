---
date: "2026-12-28"
label: First Windows guest, writable folders and VNC
title: First Mac OS 9 session on a Windows PC, writable shared folders on Linux, and screen sharing (VNC) from a MacBook
summary: "A short hands-on session on a Windows PC ran Mac OS 9.2.2 with keyboard, mouse and sound. Writable shared folders on Linux preserved older file versions in a Leopard test, and screen sharing was used from Linux and a MacBook."
status: "Guest-tested · Windows and Linux hosts"
order: 1
---

**Windows.** The session lasted less than an hour. Mouse movements worked after a repair, and Windows automated tests passed. Radeon 3D was tested on Windows the following day. Installing a guest on Windows remains untested.

**Shared folders.** A guest can be allowed to change files in one shared folder on Linux. The option is off by default and applies to one machine and one folder. A Leopard test saved a changed text file and retained the previous text and a deleted picture. The retained versions are not a backup.

**VNC.** Screen sharing was exercised from Linux and a MacBook. The optional viewer access uses a password.
