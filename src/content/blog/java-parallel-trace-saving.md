---
title: "Why a 40 ms search improvement saves the user only 20 ms"
description: "Redraw a parallel request timeline and calculate the visible savings from two proposed changes."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","Latency","Tracing"]
featured: false
draft: false
summaryZh: "重画一条并行请求的时间线，算出两种优化各自影响的等待时间。"
---

An assistant spends 10 ms preparing a question, then starts a knowledge search and a profile lookup together. Once both finish, it takes 20 ms to render a card. Two proposals each cut 40 ms from one step. Which would you try first?

[OpenAI’s performance engineering account](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast) describes putting traces and deployment changes on a timeline. We can practise with a fictional pair of branches.

## Mark the finish times

Search takes 90 ms and the profile lookup takes 70 ms. Starting at 10 ms, they finish at 100 and 80 respectively. The later finish sets the start of rendering. The user sees a card at 120 ms.

Save as `TraceSaving.java` and run `java TraceSaving.java` with JDK 17.

```java
public class TraceSaving {
    record Run(int setup, int search, int profile, int render) {
        int elapsed() { return setup + Math.max(search, profile) + render; }
        int work() { return setup + search + profile + render; }
    }
    public static void main(String[] args) {
        Run base = new Run(10, 90, 70, 20);
        for (Run run : new Run[]{base, new Run(10, 90, 30, 20),
                                 new Run(10, 50, 70, 20)}) {
            System.out.printf("work=%d elapsed=%d saved=%d%n",
                run.work(), run.elapsed(), base.elapsed() - run.elapsed());
        }
    }
}
```

| Change | Sum of durations | Elapsed | User saving |
| --- | ---: | ---: | ---: |
| Original | 190 | 120 | 0 |
| Cut profile time by 40 | 150 | 120 | 0 |
| Cut search time by 40 | 150 | 100 | 20 |

In the last row, search finishes at 60 ms. The profile arrives at 80 ms. That uses up 20 of the 40 ms we saved on search. Rendering starts at 80 ms and the card appears at 100 ms.

The `work` column adds stage durations, including any waits. CPU consumption needs its own measurement.

## Check a real trace

Locate each start and finish and the instant the consumer actually reads both results. If the profile request queues for 30 ms before starting, it finishes at 110 ms. Search finishes at 100 ms, so the join must wait until 110 ms. The card takes another 20 ms and reaches the user at 130 ms. Treating the branches as simultaneous would understate that wait by 10 ms.

Replay both changes on the same requests and compute each request’s saving before summarising the distribution. If profile details can arrive later, try displaying the search card first. Record time to first use and time to completion separately.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `TraceSaving.java`

## Reflection

I’d keep that zero in the table. The profile lookup does 40 milliseconds less work, but the card still waits for search. The change might free up the server. The reader’s stopwatch remains decidedly unimpressed.

## A question to consider

The profile lookup starts 30 milliseconds late. Search finishes at 100 milliseconds and the profile arrives at 110. If you cut 40 milliseconds off the profile lookup now, how much sooner does the reader see the card?
