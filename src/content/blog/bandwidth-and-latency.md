---
title: "Why a gigabit link can still feel slow on a remote desktop"
description: "Follow one mouse movement to the next screen update and estimate the time spent in transfer, queues and display refresh."
pubDate: "2026-12-15"
tags: ["Explainers","Networking","Latency"]
summaryZh: "跟踪一次鼠标操作从发送到画面更新的过程，分别估算传输、排队和刷新用了多少毫秒。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

I can type in a remote terminal and get a prompt back almost immediately. Then I drag a browser window on the very same computer and it follows my hand like a suitcase with one stubborn wheel. A speed test reports a gigabit. Ping is under fifty milliseconds. Can all three observations be right?

For remote desktop latency I start the clock when my finger moves and stop it when the display shows the result. Once you can account for that interval, you can make a decent prediction about whether buying more bandwidth will help.

## Follow the window, not the pointer

Imagine an application running on a computer at home. The client on your desk samples a movement and sends an event. The application handles it, the desktop compositor draws the window, and the streaming software captures and encodes a frame. The client has to receive it, decode it and wait for the display.

Some clients draw a pointer locally. A beautifully responsive white arrow can skate over an old picture. To measure an actual round trip I use a key that changes something on the remote machine, such as the background of a test page. The window frame is a better witness than the pointer.

Here is an illustrative budget with serial stages. Real pipelines overlap. These numbers are deliberately round and describe no particular product.

| Where the time went | Milliseconds |
|---|---:|
| Sample and send input | 3 |
| Baseline network travel out and back | 48 |
| Wait for painting and capture | 12 |
| Encode and decode | 14 |
| Additional queues and display wait | 23 |
| Total | 100 |

Resist the temptation to double 48. A typical ping reports a round trip. Here it stands in for basic travel in both directions, with extra waits accounted for separately. The routes may be asymmetric, protocols can get different treatment and a video frame is much bigger than a probe. Dividing ping by two will not measure either leg precisely.

## The slow lane on a gigabit connection

Suppose a compressed frame weighs 100 KB, or 800,000 bits in decimal units. On a home uplink of 20 Mb/s, putting those bits on the link alone takes at least 40 milliseconds. On 100 Mb/s it takes 8. Upgrade the office download while leaving the home uplink alone and much of that 40 milliseconds survives the shopping trip.

Frame sizes vary. The encoder can reuse most of the image while a terminal cursor blinks. Scroll through a photo gallery and a lot of pixels change at once. The burst can be much larger than the average bitrate suggests. The next frame queues behind the last one. The transport is diligently delivering a picture you no longer want.

Now suppose the computer at home is backing up photos and 500 KB is waiting to go out. The new picture of the window has to travel back over that same uplink. In decimal units the photos ahead of it take up `500 × 1000 × 8 = 4,000,000` bits. At 20 million bits per second that is 0.2 seconds of waiting just for the photos. This assumes a single first-in, first-out queue. Giving remote desktop traffic priority could change the result.

## Three comparisons worth ten minutes

Keep the same two machines, web page and scrolling gesture. Repeat each run enough times to record the common case and a couple of bad ones.

1. Start idle. Record round trip time to the other machine, dropped frames and codec timings if available. Check whether the session is direct or relayed. A ping to the relay leaves out the link between the relay and the other machine.
2. Start an ordinary file upload from the computer at home. Repeat the gesture. If round trip time climbs too, pause the upload and see whether it falls. That reversal is more informative than a speed test screenshot.
3. Go back to idle and reduce only resolution. Keep frame rate and other settings steady where possible. If ping holds while decode time and dropped frames fall, investigate hardware decoding and picture load. Record any automatic bitrate changes too.

A phone recording the key and the display together offers a useful independent check. At 120 frames per second a gap of 12 frames is about 100 milliseconds. Finger contact precedes electrical actuation, and the camera can read different rows at different times. Use this to compare settings. A two-millisecond victory is beyond its precision.

## When a detour earns its keep

A direct route usually saves a stop. A congested direct path can still lose to a steady relay nearby. Compare the actual endpoints at the hours you work. A beautiful minimum paired with a pause every few seconds makes for miserable dragging.

For programming I often prefer keeping the editor interface local and the files and compiler remote. A keystroke can appear immediately. Only tasks that really need remote pixels have to pay the whole bill.

## Sources and further reading

[IETF on queue management](https://www.rfc-editor.org/rfc/rfc7567.html) · [IETF · ICE candidates and connectivity checks](https://www.rfc-editor.org/rfc/rfc8445.html) · [IETF · TURN relays](https://www.rfc-editor.org/rfc/rfc8656.html)

[Wheels turning backwards on video](/blog/why-wheels-turn-backwards/) · [Timeouts that disappear from latency statistics](/blog/java-rag-tail-latency/)

## Reflections

When I drag a window remotely, the pointer and I get along beautifully. I stop, it stops. A little later the window frame catches up. Next time someone asks me to test the delay, I’m keeping my eye on that thin edge.

## A question to consider

The home uplink runs at 20 Mb/s and serves traffic in order. A 500 KB batch of photos is ahead of you. Double the download speed at your end. How long does that queue still cost you? Now press Space to change the remote page colour. Count from the frame showing the key press to what event?
