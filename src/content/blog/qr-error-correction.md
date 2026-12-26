---
title: "Why a damaged QR code can still scan and a tidy one fails"
description: "Start with a 148-pixel QR code and separate module size, quiet zone and error correction."
pubDate: "2026-12-15"
tags: ["Explainers","Images","Coding theory"]
summaryZh: "从一张 148 像素的二维码算起，分清每格宽度、周围留白和纠错能力各自影响哪一步。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

A colleague hands you a poster with the highest QR error correction setting. Your phone hunts between the poster and the floor. Meanwhile the crumpled label on a nearby parcel scans immediately.

I look first at the white border that often disappears during layout. A reader has to locate the grid before it can use the information in that grid to repair errors. Finding a square to read and recovering its contents happen at different stages.

## Give the camera a quiet place

A standard QR code has conspicuous squares at three corners. These finder patterns help the reader locate and orient the symbol. Alternating modules help establish the spacing. Seen at an angle, the square looks like a trapezoid. The software needs to work out where the centre of each tiny cell landed in the photograph.

The empty margin is the quiet zone. Allow at least four modules on every side for the standard QR codes discussed here. A module is the smallest square in the pattern. A price, decorative rule or textured background pressed against the edge can interfere with detection. The recovery data is inside the symbol. It has to be read to help.

Some readers cope remarkably well with clutter. That makes the border look expendable until someone brings a different camera into a dim room with glossy paper.

## What fits in 148 pixels?

A version 3 symbol has 29 modules to a side. Add four on each edge and the image spans 37 modules. Export it at 148 pixels and each module gets exactly four pixels. Print the entire image 18.5 millimetres wide and each square measures half a millimetre.

Now the event URL grows a long tail of campaign parameters. Suppose the generator moves to version 6 with 41 modules per side. The poster allocation is unchanged and the margins still matter. Each square now measures about 0.378 millimetres. The file is still called Final, but the camera has to resolve details roughly a quarter smaller.

| Same image width | Version 3 | Version 6 |
|---|---:|---:|
| Modules including margins | 37 | 49 |
| Pixels per module at 148 pixels | 4 | About 3.02 |
| Module at 18.5 mm overall | 0.500 mm | About 0.378 mm |

Integer multiples help align edges to pixel boundaries. Layout software, screenshots and social networks may rescale the result. The phone takes a fresh sample through paper or a screen, a lens and a sensor. Four pixels in the file make no promise about the number in the camera image.

## What is the denominator in 30% recovery?

The familiar L, M, Q and H levels are often described by approximate recovery rates of 7%, 15%, 25% and 30%. The manufacturer uses codewords as the unit. Each codeword contains eight bits. Covering an arbitrary 30% of a poster is quite a different experiment.

Try a much simpler game. Write 8, 5 and 4 on a slip of paper and add the total, 17. A drop of water destroys the middle entry. You know where the gap is, so 17 minus 8 minus 4 gives 5. Now suppose all three entries are readable but one was copied incorrectly. The same total alone offers little help deciding which entry to change.

QR codes use much more capable Reed–Solomon error correction. Data and recovery codewords are organised in blocks. Which codewords a stain affects, how errors are distributed across blocks and whether the locating patterns survive all matter. The paper exercise illustrates why redundancy helps. It cannot estimate a real recovery rate.

## Print a cheaper rehearsal

I would prepare a long and a short address for the same page, preferably using a short path I can maintain. Keep size and correction level fixed and note the version chosen. Then hold the address fixed and change only the correction level. Does the extra recovery information force a denser grid?

Print a strip at actual size and test several phones at the intended viewing distance. Record time to the first successful scan and verify the destination. Repeat with the final laminate and lighting. Sometimes the winning change is to give the border a few millimetres, move a decoration and shorten the address.

## Sources and further reading

[DENSO WAVE on recovery](https://www.qrcode.com/en/about/error_correction.html) · [Quiet zone dimensions](https://www.qrcode.com/en/howto/code.html) · [Versions and capacity](https://www.qrcode.com/en/about/version.html)

[Compression and edges](/blog/pixels-and-photo-size/) · [What sampling misses](/blog/why-wheels-turn-backwards/)

## Reflections

My backup for a QR code is a short address you can type. Once someone has taken two steps forward with a phone in the air, I’d spare them the third. The poster might be across the road.

## A question to consider

The poster leaves a two-module border around the QR code. You can free up two more modules on each side. Would you enlarge the pattern or widen the border? Where would you stand to test it with your phone?
