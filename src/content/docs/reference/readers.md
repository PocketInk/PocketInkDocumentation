---
title: Reader profiles
description: Choose a desktop simulator profile for an EEGOREAD, Metalio or Xteink reader.
---

After [setting up the simulator](/guides/simulator/), run the command for your model from the PocketInk firmware directory.

| Reader | Simulator command |
| --- | --- |
| EEGOREAD A4 | `make sim-eego` |
| EEGOREAD A4 Lite | `make sim-eego-lite` |
| Metalio E-Ink 4 | `make sim-metalio` |
| Xteink X3 | `make sim-x3` |
| Xteink X4 | `make sim-x4` |
| Xteink X4 Pro | `make sim-x4-pro` |

The A4 Lite profile simulates an A4 without a frontlight. Its match to retail hardware is unconfirmed.

## Hardware status

Simulator tests cover software behavior. Display refresh, touch alignment and other hardware features require checks on a physical reader. See the [device catalog](https://pocketink.net/devices/) for current results.
