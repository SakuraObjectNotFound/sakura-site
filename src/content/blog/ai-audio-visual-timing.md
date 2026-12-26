---
title: "Three frames late in a generated video"
description: "Line up sound, score, scene instructions and editable layers on a common timeline."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Research", "AI News"]
draft: false
summaryZh: "把声音、乐谱、画面脚本和可编辑图层放到同一条时间线上。"
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://arxiv.org/abs/2612.02428v1", "publisher": "arXiv"}
---

Plan a five-second clip with knocks at seconds one and four and a light at second three. Log intended times, visible changes and audio onsets. Delay only the light by half a second in the next take. If both knocks move, the edit reached beyond its target.

Section dates refer to the 2026 announcement or paper version. The exercises are our own proposals for testing the ideas on specific tasks.

<span id="case-ai-research-2601-03233"></span>

## 01-06 · How LTX-2 keeps sound in time with a picture

LTX-2 brings audio and video generation together. This exercise isolates one event, the gap between a knuckle touching a door and the sound it makes.

**What do three frames sound like?**

Take a test clip recorded at 25 frames per second. A knuckle touches the door in frame 40 and the knock lands in frame 43. The three-frame gap is 120 milliseconds. Give late sounds a positive sign.

Now try two knocks. One lands 120 ms late and the other 120 ms early. The signed mean is zero. The mean absolute offset is still `(120 + 120) / 2 = 120` ms. Keep the individual signs to see the shift from late to early.

[LTX-2: Efficient Joint Audio-Visual Foundation Model · arXiv v1 · 2026-01-06](https://arxiv.org/abs/2601.03233v1)

<span id="case-ai-research-2609-33757"></span>

## 09-27 · YuE2 starts with a score before producing audio

YuE2 connects symbolic music with audio. A written rest anchors the comparison even though an instrument’s decay may carry into the beat.

**Leave a beat of silence in bar two**

Write a four-bar phrase with a one-beat rest in the second bar. Locate the rest in the score, then listen to the recording and mark the next note onset.

If sound carries through the written rest, listen for the difference between a fading note and a fresh attack. Those observations point to different stages of production.

[YuE2: Unifying Symbolic and Audio Music Generation at Frontier Quality · arXiv v1 · 2026-09-27](https://arxiv.org/abs/2609.33757v1)

<span id="case-ai-research-2610-05608"></span>

## 10-04 · Reviewing five seconds of sound and picture from Kandinsky 6.0

Separate two timelines in a Kandinsky 6.0 video exercise. Impact and speech share an audio track yet each has its own visual reference.

**Put two sound sources in five seconds**

Plan a five-second shot. A cup lands on a table at second one and a speaker says “Done” at second four. Pair the contact frame with the tap, then pair the lip movement with the spoken word.

Record the onset and offset for each pair. If the tap lines up and the word comes late, the two entries help distinguish a local timing issue from a shift of the whole track.

[Kandinsky 6.0 Video: Foundation Models for Synchronized Video and Audio Generation · arXiv v1 · 2026-10-04](https://arxiv.org/abs/2610.05608v1)

<span id="case-ai-research-2612-02428"></span>

## 12-01 · What a scene specification gives a generative renderer

Treating a model as a renderer means deciding what the script fixes and what can vary. Here direction and timing are explicit constraints.

**Run the same storyboard three times**

Write a short shot description. A red umbrella enters from the left, passes a lamp at second two and leaves to the right. Treat direction, crossing time and exit position as three acceptance criteria.

Generate three versions and compare frames at matching times. Check the required motion first, then assess rainfall, reflections and lighting separately. The next storyboard can spell out whichever cue proved ambiguous.

[Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond · arXiv v1 · 2026-12-01](https://arxiv.org/abs/2612.02428v1)

<span id="case-ai-research-2603-02138"></span>

## 03-02 · What remains editable in an OmniLottie animation

OmniLottie deals with vector animation. A designer taking over the asset needs to change colour and timing independently. Playback tests neither operation.

**Change the colour and keep the beat**

Try a handoff with an animated bouncing dot. Recolour it from blue to orange. Then delay the second bounce by four frames. Save each change separately.

Inspect the first bounce frame by frame. If recolouring requires redrawing the path, or delaying one bounce moves both, the next editor will have to untangle those properties.

[OmniLottie: Generating Vector Animations via Parameterized Lottie Tokens · arXiv v1 · 2026-03-02](https://arxiv.org/abs/2603.02138v1)

## Reflection

All I asked for was a half-second delay on the light. The first thing I’d check is the two knocks. If one comes 120 milliseconds late and the other 120 milliseconds early, the report can give me a lovely round zero. I’d check each knock before signing off.

## A question to consider

Freeze the frame where the hand touches the door. Which point on the waveform would you mark to tell whether the knock came early or late?
