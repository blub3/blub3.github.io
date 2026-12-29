---
date: "2026-12-27"
label: Tiger reaches 366 MiB in a memory test
title: An experimental third memory bank increases available RAM
summary: "A test firmware exposed 366 MiB to Tiger instead of the default 272 MiB. A memory pattern check across 160 MiB and six further runs over an hour found no incorrect words."
status: "Console-tested · experimental firmware"
order: 4
source:
  label: "Read the console memory test results"
  url: https://github.com/blub3/osx360-drivers/blob/c664f2681192e29738c620e679baa622450912f6/README.md#latest-milestones
---

In the memory test, the default configuration recorded 16,546 page-outs and took 17.14 seconds for the first pass. With the extra bank, it recorded zero page-outs and took about two seconds. One of three starts stopped at the firmware's final line, and the cause remains unconfirmed. The extra memory is still on a [firmware development branch](https://github.com/blub3/openbios/tree/firmware/tiger-ram) and is disabled in the default boot.
