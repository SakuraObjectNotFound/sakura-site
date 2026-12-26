---
title: "From a recording to a reply you can play"
description: "Trace a repeated or clipped word through framing, overlapping chunks, transcription and playback."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering", "AI News", "langchain4j"]
draft: false
summaryZh: "把切帧、分段、转写和播放串在一起，查清一句话在哪一步被重复或截断。"
---

Record ten seconds of counting and say “seven” at second 5. Transcribe the first six seconds and the last six separately. The clips start at 0 and 4 seconds. The recogniser hears the two seconds from 4 to 6 twice.

Suppose both transcripts have precise timings. One puts “seven” at second 5 and the other at second 1. Add back the clip starts. Both 0 + 5 and 4 + 1 point to second 5 of the recording. Keep both raw transcripts and flag words at overlapping times for review.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-ai-workshop-audio-frames`, run `java Demo.java` and compare the result with `expected.txt`. The archive covers frame counts, windowing and error rates in the first three sections. The last section needs a real speech response and a client that can play it.

<span id="case-java-ai-workshop-audio-frames"></span>

## Two short packets make two complete windows

Zoom in on the waveform. It’s recorded as a series of samples. This program takes 400 consecutive samples for a frame and moves the start forward by 160 for the next one. Split 560 samples into two packets of 280. Neither holds a whole frame, yet together they hold two. How much of the first packet should we keep?

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"399","400","560"}) {
            System.out.println(Math.max(0, Integer.parseInt(s)<400 ? 0 : 1+(Integer.parseInt(s)-400)/160));
        }

        int available = 0, start = 0;
        for (int packet : new int[]{280, 280, 160}) {
            available += packet;
            while (available >= 400) {
                System.out.println("frame " + start);
                start += 160;
                available -= 160;
            }
            System.out.println("keep " + available);
        }
    }
}
```

```text
0
1
2
keep 280
frame 0
frame 160
keep 240
frame 320
keep 240
```

The first three lines count whole frames in recordings of 399, 400 and 560 samples. Then comes `keep 280`. Save the entire first packet. When the second arrives, frame one takes samples 0 through 399 and frame two takes 160 through 559. The next starts at 320, so save samples 320 through 559, all 240 of them. A third packet of 160 brings the count back to 400.

I vary packet boundaries and compare all frame starts with an offline pass. Under the stated no-padding policy the final 240 samples do not form a frame. A padded tail would need its own marker.

Complete example · `java-ai-workshop-audio-frames/Demo.java`

<span id="case-java-ai-workshop-overlap-stride"></span>

## When the last window fits exactly

Text can carry an overlap too. Suppose we index a transcript and its last passage keeps taking two places in search results. Try a 224-token document with chunks of up to 128 and an overlap of 32. Write down each range. Here `0..128` includes positions 0 through 127, leaving out the right endpoint.

```java
int size = 128, length = 224;
for (int overlap : new int[]{32, 128}) {
    if (overlap < 0 || overlap >= size) {
        System.out.println("invalid");
        continue;
    }
    for (int start = 0; start < length; start += size - overlap) {
        int end = Math.min(start + size, length);
        System.out.println(start + ".." + end);
        if (end == length) break;
    }
}
```

**Lines 4–6 of the full output**

```text
0..128
96..224
invalid
```

Window two starts at 96 and reaches the end. Testing only the start would produce a third window from 192 to 224, entirely inside the second one. In the other run the stride would be zero. Validation stops the loop before it starts.

Change the length to 225 and the third window earns its place. I check for gaps, at least one fresh token per window and zero windows for an empty document.

Complete example · `java-ai-workshop-overlap-stride/Demo.java`

<span id="case-java-ai-workshop-edit-wer"></span>

## One error in a very short recording

A two-word command contains one error. A ninety-eight-word interview also contains one. A reviewer reports more than a quarter while another reports two percent. I start by writing down the two denominators.

```java
double perClip = (1.0/2 + 1.0/98) / 2;
double pooled = (1.0+1) / (2+98);
System.out.printf(Locale.ROOT, "%.2f%% %.2f%%%n", perClip*100, pooled*100);
int inserted = 25;
System.out.println((20 + inserted) + " " + inserted/20.0);
```

**Lines 4–5 of the full output**

```text
25.51% 2.00%
45 1.25
```

Word error rate (WER) counts substitutions, deletions and insertions and divides by the number of words in the reference. Average the two rates and the short command gets half the weight, giving about 25.51%. Pool the recordings and it’s two errors in a hundred words, or 2%.

In the last line all 20 reference words survive and 25 more appear, making 45. The denominator is still 20. The result, 25 ÷ 20 = 1.25, shows how WER can exceed 100%.

For command-driven products I also track exact command matches. A long interview cannot press the right button for a failed command. Freeze punctuation, number handling and tokenization before comparing either aggregate.

Complete example · `java-ai-workshop-edit-wer/Demo.java`

<span id="case-release-lab-tts-response-playback"></span>

## Following a Java speech response into the player

LangChain4j 1.18.0 added OpenAI text-to-speech support. A successful HTTP call leaves open a practical question: can the player decode the bytes your Java service returns? [langchain4j/langchain4j 1.18.0 · 2026-07-17](https://github.com/langchain4j/langchain4j/releases/tag/1.18.0)

### Before pressing play

Record a short audio clip yourself and use it as a local response fixture. Pass it through the application’s real output path. Record the byte count, content type and duration reported by the player. Try a truncated copy as well and observe whether the UI reports a decode error or simply ends early. Apply the same checks to a saved provider response if one is available. A file extension alone tells you little about the bytes.

## Sources

- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)
- [Java 17 · JLS 15.18](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.18)
- [Hugging Face · Word error rate](https://huggingface.co/learn/audio-course/en/chapter5/evaluation)

## Reflection

My test speaker gets two lines. First “seven,” then “seven seven.” I’d worry if the transcripts came back beautifully consistent, with a single “seven” on each line.

## A question to consider

Two transcript segments put the start of “seven” just 80 ms apart on the original timeline. Clip that span with a second on either side. What would you need to hear before deleting the second “seven”? If noise covers the crucial bit, what should you save for the next reviewer?
