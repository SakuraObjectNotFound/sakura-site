---
title: "Measuring inter-token decoding throughput"
description: "Twenty-one tokens and twenty gaps. The fence-post puzzle has found a new job. A stream of 21 tokens has 20 intervals between its first and last tokens. Match the numerator to the timing window."
pubDate: 2026-07-29
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "21 个词元只隔了 20 段时间，数栅栏时那道老题又回来了。一次流式输出有 21 个词元，从首个到末个之间只有 20 个间隔，计时窗口要与分子对应。"
---

Archive date 2026-07-29. First published on 2026-12-12.

A stream of 21 tokens has 20 intervals between its first and last tokens. Match the numerator to the timing window.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1000","2000","500"}) {
            System.out.println(20000 / Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
20
10
40
```

## Equal decode rates, five extra seconds of waiting

I measure milliseconds from dispatch. Two responses contain twenty-one tokens spaced over one second from first to last. A third returns just one. Which part of the wait disappears from a single speed metric?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (int[] r : new int[][]{{100,1100,21},{5100,6100,21},{300,300,1}}) {
    int gaps = r[2] - 1;
    String rate = r[1] > r[0] && gaps > 0
        ? Double.toString(1000.0 * gaps / (r[1] - r[0])) : "n/a";
    System.out.println(r[0] + " " + rate + " " + r[1]);
}
```

**Additional output**

```text
100 20.0 1100
5100 20.0 6100
300 n/a 300
```

After the first token there are twenty gaps. Counting twenty-one overstates speed by five percent. All five extra seconds in row two precede the first token. Row three has no observable interval, so entering zero would distort the average.

I report time to first output, completion time and the count of usable rate samples. If several tokens arrive together, label timestamps as network chunks or model emissions before comparing intervals.

## Sources and further reading

- [Why a ninefold drop in p95 can hide two missing answers](/blog/java-rag-tail-latency/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Computing the next chunk start with overlap](/blog/java-ai-workshop-overlap-stride/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The input is milliseconds. Track queueing before the first token separately in the user-facing latency measure.

## A question to consider

Two replies each take one second from first token to last. One reader waits five extra seconds for the first word. Where does that delay belong?
