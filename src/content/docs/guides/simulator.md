---
title: Desktop simulator
description: Run PocketInk on Apple Silicon and read the sample book.
---

The simulator runs the reader on your Mac and stores books on a virtual SD card. You can leave your physical reader disconnected.

## Start the A4 simulator

Use an Apple Silicon Mac with the Xcode command line tools, Python 3.13, SDL2, CMake, Node.js and pnpm. Open Terminal in the **PocketInk firmware** checkout and run these commands.

```sh
make setup
make doctor
make sim
```

The default profile is EEGOREAD A4. You can also [choose another reader](/reference/readers/).

## Read your first book

1. Select **Browse Files**.
2. Open **Night Train**.
3. Drag from right to left to turn the page.

To read your own EPUB, copy it into `.state/eego/fs_/` in the firmware checkout. Each simulator profile has its own virtual card.
