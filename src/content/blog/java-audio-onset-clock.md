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

Start with decoded mono, signed 16-bit PCM. A synthetic 16 kHz array makes the expected result easy to calculate. A single impulse sits at index 16. A sustained negative value begins at index 3200. Save `OnsetClock.java` and run it on Java 17.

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

One sample over the threshold produces 1 millisecond. Requiring 80 consecutive samples places the beginning of the qualifying interval at 200 milliseconds. Those 80 samples span 5 milliseconds. Detection happens at the end of the run, so subtract `run - 1` to locate the start.

## Keep three timestamps for a listening test

Use the same monotonic clock for the request, the arrival of the first audio packet and the player consuming its first frame. Measure the first useful sound within the stream separately. If playback begins 150 milliseconds after the request and the main signal begins 200 milliseconds into the clip, excluding the isolated click at 1 millisecond, uninterrupted playback reaches the main signal about 350 milliseconds after the request.

Real speech crosses zero frequently. A continuous amplitude threshold can miss a whole sentence. Use this fixture to test the time conversion. For recordings, try root mean square energy over short windows and check soft openings, background noise and silence by ear. Keep the exercise threshold out of any automatic trimming step.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `OnsetClock.java`

## Reflection

I’d keep the click. It gives a sound detector something to celebrate at 1 millisecond, while the sustained signal starts at 200. The player took another 150 milliseconds to start up. With uninterrupted playback, that puts the first sustained sound about 350 milliseconds after the request.

## A question to consider

A sentence stalls for half a beat. How would you replay a downloaded copy to tell whether the pause was in the recording or the player ran out of audio?
