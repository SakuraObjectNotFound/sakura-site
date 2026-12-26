---
title: "How ten seconds of audio can contain twelve seconds of speech"
description: "Turn speaker timestamps into half-open intervals. Merge overlaps in Java and measure how much of a recording contains speech."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","Gemini","Speech recognition"]
featured: false
draft: false
summaryZh: "把多说话人转写结果转成半开区间，用 Java 合并重叠片段，计算录音中有人说话和无人说话的时长。"
---

A dashboard shows a ten-second recording. Both speakers talked for six seconds. Subtract both speaking times from the recording length and you get 10 − (6 + 6), or minus two seconds of silence. What happened to the seconds when both people spoke at once?

Google’s [Gemini Transcribe 1 announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) describes word timestamps and speaker information for recorded audio. The application decides how to count those intervals. We will use hand-labelled segments, so you can run the exercise locally.

## Shade ten squares first

Draw ten one-second squares on each of two rows. A speaks from 0 to 4 seconds and from 6 to 8. B speaks from 2 to 8. Count the coloured squares on both rows and you get twelve. Overlay the rows and only the first eight squares have colour. The last two are silent.

Save `SpeechUnion.java` and run it on Java 17. All endpoints are integer milliseconds. Each interval includes its start and excludes its end.

```java
import java.util.*;

public class SpeechUnion {
    record Span(long start, long end) {}

    static long covered(List<Span> spans, long duration) {
        if (duration < 0) throw new IllegalArgumentException();
        long right = 0, sum = 0;
        for (var s : spans.stream().sorted(Comparator.comparingLong(Span::start)).toList()) {
            if (s.start < 0 || s.end < s.start || s.end > duration)
                throw new IllegalArgumentException(s.toString());
            long begin = Math.max(right, s.start);
            if (s.end > begin) sum += s.end - begin;
            right = Math.max(right, s.end);
        }
        return sum;
    }

    public static void main(String[] args) {
        var a = List.of(new Span(6000, 8000), new Span(0, 4000));
        var b = List.of(new Span(2000, 8000));
        var all = new ArrayList<>(a);
        all.addAll(b);
        long person = covered(a, 10000) + covered(b, 10000);
        long active = covered(all, 10000);
        System.out.println(person + " " + active + " " + (10000 - active));
    }
}
```

## Add only the uncovered tail

Sort by start time. The variable `right` holds the furthest endpoint reached. A segment enclosed by earlier coverage adds zero. Taking the maximum when updating the endpoint keeps a short nested segment from pulling the boundary backwards.

The program prints `12000 8000 2000`. These are cumulative speaker milliseconds, milliseconds with at least one active speaker and milliseconds of silence. Both speakers are active in [2, 4) and [6, 8), for four seconds in total. Give B a duplicate interval from 3 to 4 seconds. All three results should stay fixed. An endpoint of 10001 milliseconds should trigger the bounds check.

For two speakers, subtracting the second number from the first gives their overlap. Three people speaking together for one second contribute two seconds to that difference. To measure time with at least two active speakers in larger meetings, sweep through start and end events and track the active count.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `SpeechUnion.java`

## Reflection

“Minus two seconds of silence” is a useful warning. Two speaker bars can grow together while the wall clock ticks just once. I’d put a ten-second timeline under the bars so the four seconds of overlap have somewhere to show up.

## A question to consider

Keep all the timestamps, but label A’s voice from second 6 to second 8 as C. Which figure changes, A’s speaking time or the total silence in the room? How would you check?
