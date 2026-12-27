---
title: padview
summary: An experimental wireless controller diagnostic for Mac OS X Tiger. See connected controllers and live input, identify individual pads and test rumble.
order: 30
indicators: [Buttons, Sticks, Triggers, LEDs & rumble]
links:
  - label: Read the two-controller console test
    url: https://github.com/blub3/osx360-drivers/blob/f044c3983ad5ff4c64409ac92db88d30d360acaf/docs/input-two-2026-12-15.md
  - label: Read the keyboard and mouse test
    url: https://github.com/blub3/osx360-drivers/blob/f044c3983ad5ff4c64409ac92db88d30d360acaf/docs/input-p3-2026-12-15.md
  - label: Browse the padview source
    url: https://github.com/blub3/osx360-drivers/blob/f044c3983ad5ff4c64409ac92db88d30d360acaf/XenonInput/tools/padview.m
---

**How it works.** The app reads the console’s wireless receiver and shows four controller slots. Select a connected pad to watch its buttons, stick positions and trigger levels. Identify rotates that pad’s LED ring, and Rumble sends a short vibration. Logs and replay help diagnose connection and input problems.

**Tested on real hardware.** On 15 December 2026, two wireless controllers were detected under Tiger 10.4.11 on an Xbox 360 Slim. Both reached their full stick and trigger ranges, and the LED and rumble checks passed for each pad. The simultaneous input test recorded 10 A-button presses and 10 releases from each controller, with zero read errors or short packets.

**Controller mapping.** An optional Send switch converts controller input into keyboard and mouse events. A separate console test recorded nine key presses with matching releases and 26 pointer movements in TextEdit. The switch is off when the app starts.

**Still experimental.** Game compatibility, use with all four controllers simultaneously and system-wide controller driver support still need work.
