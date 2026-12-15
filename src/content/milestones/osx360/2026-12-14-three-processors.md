---
date: "2026-12-14"
label: "Three processors by default"
title: "Tiger boots on three processors with the GPU drivers loaded"
summary: "The default boot runs three hardware threads, one on each core, and loads the Xenos GPU drivers from its boot archive."
status: "Console-tested · default boot"
order: 1
source:
  label: "Read how the default boot is made"
  url: https://github.com/blub3/osx360-drivers/blob/main/docs/default-boot.md
---

**What worked.** Before the switch, the three processors ran a night of 420 minutes under load without a stop. The OpenGL plug-in for the GPU-drawn desktop is in `main` since this day. On the default, a 13-minute session on that desktop drew all 4,662 updates on the GPU with no give-ups. On 2026-12-12 a test profile had drawn the desktop on the GPU from the first login in five of five starts.

**Still open.** The GPU-drawn desktop is switched on for a session, not by default. A fourth processor, or the first core’s second thread, still ends in a stop of the whole console after minutes to hours. One stall on the default after 6 hours of use has no known cause yet.
