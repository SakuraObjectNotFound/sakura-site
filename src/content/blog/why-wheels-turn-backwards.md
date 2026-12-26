---
title: "Why wheels spin backwards on video and clocks can too"
description: "Watch a second hand at 59-second intervals to explain backward wheels on film and the same sampling effect in sound."
pubDate: "2026-12-15"
tags: ["Explainers","Physics","Video"]
summaryZh: "每隔 59 秒看一次秒针，解释车轮在视频中倒转的错觉，再把同一套采样原理用到声音上。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

Photograph a clock when the second hand is at twelve. Wait 59 seconds and take another picture. Wait another 59 and take a third. Flip through the pictures. The hand steps left, then left again. In under two minutes you have made a short film of time running backwards.

Every photograph is accurate. The trouble lies in the motion we infer between photographs. The same trick explains why a car can travel forwards on wheels that appear to turn backwards.

## Give the wheel a single white dot

Paint everything black except for one white mark on the rim. The camera takes 24 pictures per second with sufficiently short exposures to see the mark. The wheel turns forwards 23 times per second. It covers 23/24 of a turn in one frame interval, just 15 degrees short of returning to the start.

If the first dot is at the top and the next sits 15 degrees to its left, did it move 15 degrees backwards or 345 degrees forwards? Either journey reaches exactly the same destination. Multiply the apparent backwards step by 24 and you get one reverse revolution per second.

| Actual turns per second | Forward step | Apparent shortest path |
|---:|---:|---|
| 1 | 15° | One turn forwards per second |
| 23 | 345° | One turn backwards per second |
| 24 | 360° | Stationary |
| 25 | 375° | One turn forwards per second |

The last row is even stranger. One turn and 25 turns per second leave identical pictures. Enlarge each frame to the size of a wall and the extra revolution will still be missing. The camera never recorded it.

## Add six identical spokes

Real wheels rarely carry a nice white dot for our convenience. Six identical, evenly spaced spokes make the picture repeat after a sixth of a turn. Just four revolutions per second give 24 repeats of the pattern. On our ideal 24 fps recording the wheel stands still again.

Sometimes the hub and the sidewall seem to be turning at different speeds. Step through the frames looking for a valve, a logo or a speck of mud. A distinctive feature lengthens the repeat period and rules out some interpretations. Once the mark smears into a grey line it makes a poor witness.

## What more frames buy you

Film the single dot at 23 revolutions per second with a 60 fps camera. It advances 138 degrees per frame. The shorter path finally points the right way. This interpretation assumes the real motion covers less than half a turn between samples. At exactly half a turn the two directions are equally close.

Read the height of the white dot on a vertical scale. Mark the top 1, the middle 0 and the bottom −1. Starting at the top and moving a quarter turn each time gives `1, 0, −1, 0, 1`. Take three quarters of a turn at a time instead. You get the same five numbers.

In sound this is called aliasing. At 8,000 samples per second, a 2,000 Hz tone advances a quarter of a cycle per sample and a 6,000 Hz tone advances three quarters. Two cosines of equal amplitude starting at their peaks, with zero initial phase, leave identical samples at those instants.

The sampling theorem gives us a way out under specific conditions. For an ideal baseband signal with a bounded highest frequency, sample strictly above twice that frequency and use a suitable reconstruction method. Real filters also need room for a transition band. Before reducing the sample rate, attenuate frequencies the new rate cannot accommodate. Once two tones have delivered the same answer sheet, a clever editor needs outside clues to guess which one you meant.

## Make a movie on paper

Draw a clock face. Use a coin for the mark. Start at twelve, advance eleven hour positions clockwise and photograph only the destination. Repeat. In the pictures the coin steps anticlockwise one position at a time. Try thirteen positions clockwise instead. Put the sequences side by side and the reversal is plain. No spinning machinery required.

When diagnosing actual footage, distinguish frame rate from exposure time. Shorter exposures can sharpen a mark while leaving the interval between observations untouched. A camera reading rows in succession can even make straight spokes appear bent. Reversal, blur and bending can share a shot for different reasons.

## Sources and further reading

[Illustrated sampling theorem](https://www.dspguide.com/ch3/2.htm) · [Choosing an antialias filter](https://www.dspguide.com/ch3/5.htm)

[What happens to image pixels](/blog/pixels-and-photo-size/) · [Counting audio windows](/blog/java-speech-pipeline-ledger/#case-java-ai-workshop-audio-frames)

## Reflections

Look at a clock every 59 seconds and the second hand politely backs up a tick. A terrible way to wait for the end of the workday. I’d change the interval before taking another hundred readings.

## A question to consider

A sensor reports the same temperature at noon all week. You get one extra reading tomorrow. What time do you pick, and why?
