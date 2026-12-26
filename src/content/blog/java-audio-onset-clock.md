---
title: "Measuring the quiet gap at the start of a generated voice clip"
description: "Build a small PCM signal with a click and a quiet lead-in. Separate first-packet latency, silence in the clip and audible playback."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","TTS","Audio"]
featured: false
draft: false
summaryZh: "用 Java 合成带短促杂音的测试信号，把首包耗时、音频静音和实际听到声音的时间拆开测。"
---

A generated clip opens with a faint click. The first spoken word arrives a moment later. The service log says the first packet arrived promptly. Both observations can be accurate because the clocks cover different intervals.

Reading about [Phonon’s language coverage](https://huggingface.co/blog/phonon-15-languages) and its [smaller models](https://huggingface.co/blog/phonon-small) made me want a column for leading silence in listening tests. Record the exact model and language first. The three small variants in the latter announcement list English. Language coverage varies across the family.

## Plant two signals in a clip

Think of the clip as a series of numbers, each recording the amplitude at one instant. We use decoded mono, signed 16-bit PCM at 16 kHz. That gives us 16,000 samples per second, or 16 per millisecond.

We can build the array by hand. Counting from index 0, put a click at `pcm[16]` and a stretch of −900 values starting at `pcm[3200]`. The program compares absolute amplitudes with 500, so the negative samples count too. Save as `OnsetClock.java` and run `java OnsetClock.java` on Java 17.

```java
import java.util.Arrays;

public class OnsetClock {
    static int start(short[] pcm, int threshold, int run) {
        if (threshold <= 0 || run <= 0) throw new IllegalArgumentException();
        int count = 0;
        for (int i = 0; i < pcm.length; i++) {
            count = Math.abs((int) pcm[i]) >= threshold ? count + 1 : 0;
            if (count == run) return i - run + 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int hz = 16000;
        short[] pcm = new short[8000];
        pcm[16] = 3000;
        Arrays.fill(pcm, 3200, 4800, (short) -900);
        for (int run : new int[]{1, 80}) {
            int frame = start(pcm, 500, run);
            System.out.println(frame < 0 ? "quiet" : frame * 1000L / hz + " ms");
        }
    }
}
```

Accept one sample and the click wins. The program prints `1 ms`. Requiring 80 consecutive samples delays the decision until index 3279. To find the start of that run, work back to `3279 − (80 − 1) = 3200`. Divide by 16 samples per millisecond and the second line reads `200 ms`. The 80 samples used for confirmation span 5 ms.

## Keep three timestamps for a listening test

Use the same monotonic clock for the request, the arrival of the first audio packet and the player consuming its first frame. Measure the first useful sound within the stream separately. If playback begins 150 milliseconds after the request and the main signal begins 200 milliseconds into the clip, excluding the isolated click at 1 millisecond, uninterrupted playback reaches the main signal about 350 milliseconds after the request.

Real speech crosses zero frequently. A continuous amplitude threshold can miss a whole sentence. Use this fixture to test the time conversion. For recordings, try root mean square energy over short windows and check soft openings, background noise and silence by ear. Keep the exercise threshold out of any automatic trimming step.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `OnsetClock.java`

## Reflection

In a race to trip the detector, the little click at 1 ms wins hands down. Now ask what the speaker said. Even the sustained signal can’t supply a single word. These samples were made up for a timing test.

## A question to consider

Use the same artificial samples. This time continuous playback starts 90 ms after the request. One listener stops the clock at the click, the other at the start of the sustained signal. What readings do they get?
