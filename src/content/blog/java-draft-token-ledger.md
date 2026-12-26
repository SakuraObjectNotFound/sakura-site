---
title: "What a 4.5× phone result means for speculative decoding in Java"
description: "Start with Liquid AI’s phone measurements and time two simulated decoding rounds. Accepting more candidates can leave the reader waiting longer."
pubDate: "2026-12-26"
firstPublished: "2026-12-26"
tags: ["Java", "AI Engineering", "Inference", "Benchmark"]
featured: false
draft: false
summaryZh: "从 Liquid AI 公布的手机数据出发，动手算两轮解码。一次接受更多候选，有时反而让用户多等了一会儿。"
---

In these simulated logs A and B each run for two rounds. A small model drafts a continuation and a larger model checks how much it can use. This is speculative decoding. We count tokens, the pieces of text a model works with. A word can take several tokens.

A gets 2.5 draft tokens accepted per round on average and B gets 4. Yet A delivers 70 tokens per second and B only 62.5. Where does the time go?

## Read the phone result in context

On December 21 Liquid AI published DFlash2 draft models for LFM3. On a Samsung Galaxy S26 Ultra the team reported LFM3-1.7B generation at 40 tokens per second, rising to 178 with a drafter. Dividing the published integers gives 4.45, roughly 4.5 to one decimal place. The figure belongs to that device, runtime and sampling setup.

A smaller model proposes possible continuations and the target checks them together. Candidates can branch into a tree. Three continuations may share a prefix, yet the delivered sentence advances along just one path. Counting every verified node as output would inflate the apparent speed.

## Put a clock on each round

Separate proposed, accepted and committed tokens. For this exercise every round commits the accepted tokens plus one from the target. That is a convention for these fixtures. Implementations can stop, truncate or verify differently. Record the actual committed count.

| Run and round | Proposed | Accepted | Committed | Time |
| --- | ---: | ---: | ---: | ---: |
| A1 | 6 | 4 | 5 | 25 ms |
| A2 | 6 | 1 | 2 | 75 ms |
| B1 | 6 | 4 | 5 | 60 ms |
| B2 | 6 | 4 | 5 | 100 ms |

A runs at 200 tokens per second in the first round and about 26.7 in the second. The unrounded rates have an arithmetic mean of about 113.3. Round two takes 75 of the 100 milliseconds, so it deserves three quarters of the weight when estimating overall throughput. Seven committed tokens divided by 0.1 seconds gives 70.

## Print both averages

Save as `DraftLedger.java` and run `java DraftLedger.java` with JDK 17. Check `accepted` for A. Divide the 4 + 1 accepted tokens by two rounds to get the opening figure of 2.5, or by all 12 proposals to get the 41.7% printed here. The rounds run in sequence so their times add up. `mean` averages the individual rates and `overall` covers the entire run.

```java
import java.util.*;

public class DraftLedger {
    record Round(int proposed, int accepted, int committed, long ms) {}

    static void report(String name, List<Round> rows) {
        long proposed = 0, accepted = 0, emitted = 0, elapsed = 0;
        double sumRates = 0;
        for (var r : rows) {
            if (r.proposed < r.accepted || r.accepted < 0 ||
                r.committed < r.accepted || r.ms <= 0)
                throw new IllegalArgumentException("inconsistent round");
            proposed += r.proposed;
            accepted += r.accepted;
            emitted += r.committed;
            elapsed += r.ms;
            sumRates += 1000.0 * r.committed / r.ms;
        }
        if (proposed == 0 || elapsed == 0) throw new IllegalArgumentException();
        System.out.printf(Locale.ROOT,
            "%s accepted=%.1f%% tokens=%d time=%dms mean=%.1f overall=%.1f%n",
            name, 100.0 * accepted / proposed, emitted, elapsed,
            sumRates / rows.size(), 1000.0 * emitted / elapsed);
    }

    public static void main(String[] args) {
        report("A", List.of(new Round(6, 4, 5, 25), new Round(6, 1, 2, 75)));
        report("B", List.of(new Round(6, 4, 5, 60), new Round(6, 4, 5, 100)));
    }
}
```

```text
A accepted=41.7% tokens=7 time=100ms mean=113.3 overall=70.0
B accepted=66.7% tokens=10 time=160ms mean=66.7 overall=62.5
```

## When does a larger draft tree pay off?

B delivers 3 more tokens than A but takes an extra 60 milliseconds. At A’s average rate, that much time would buy 4.2 tokens. That shortfall explains why B trails A.

Suppose A checks more branches and delivers two extra tokens. To sustain 70 tokens per second, nine tokens have a budget of 9 ÷ 70 seconds, about 128.57 milliseconds. Subtract the original 100 milliseconds and the extra work gets about 28.57. Set the controls above to nine tokens and 129 milliseconds and watch the rate drop below the original.

On a device I would record prompt, sampling parameters, model and quantisation versions, alternate the configurations and keep the later runs as the phone warms up. If drafting overlaps verification, take elapsed time from start and end readings on one monotonic clock. Track first-token latency and total response time separately, especially for short answers.

I ran this Java program locally. The controls use the illustrative data. The phone measurements are Liquid AI’s own.

## Measurement and related exercise

[Liquid AI · LFM3 / DFlash2 · 2026-12-21](https://huggingface.co/blog/LiquidAI/lfm3-dflash2)

[Adding prefill time back into a long request](/blog/llm-prefill-decode-crossing/)

[Download the exercises and recorded outputs](/downloads/objectnotfound-labs-20261226.zip) · `DraftLedger.java`

## Reflection

A1 clocks 200 tokens a second. I’d love to see it keep that up, but it clocks off after 25 milliseconds. A2 takes over and spends the next 75 milliseconds delivering two tokens. I’m glad the report didn’t stop at the first row.

## A question to consider

Both replies finish at ten seconds. A flashes “Sure” almost immediately, then stalls. B starts later but finishes its first sentence sooner. Besides the finish time, which two moments should the stopwatch record to show how long each reader waits?
