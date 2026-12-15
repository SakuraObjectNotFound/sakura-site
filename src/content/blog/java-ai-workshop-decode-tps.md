---
title: "Measuring inter-token decoding throughput"
description: "Twenty-one tokens and twenty gaps. The fence-post puzzle has found a new job. A stream of 21 tokens has 20 intervals between its first and last tokens. Match the numerator to the timing window."
pubDate: 2026-07-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Computing the next chunk start with overlap](/blog/java-ai-workshop-overlap-stride/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The input is milliseconds. Track queueing before the first token separately in the user-facing latency measure.

## A question to consider

Two replies each take one second from first token to last. One reader waits five extra seconds for the first word. Where does that delay belong?
