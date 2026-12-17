---
title: "Two thresholds, two denominators and one batch of samples"
description: "Of 100 requests, 40 took over 200 ms and 10 over 500 ms. Both on-call reports are right. Which question did each answer?"
pubDate: "2026-12-12"
updatedDate: "2026-12-17"
tags: ["Java", "Probability", "Commons Math"]
draft: false
featured: false
summaryZh: "100 个请求里，40 个超过 200 毫秒，10 个超过 500 毫秒。值班群里两个比例都对，大家在回答哪道题？"
---

One dashboard says 10%. Another says 25%. They cover the same minute and even agree on the ID of the slowest request. Start by counting the requests each chart admits.

## Split the log into three buckets

Out of 100 requests, 60 finish within 200 ms, 30 fall in `(200, 500]` and 10 exceed 500 ms. A product manager asking about the full population gets `10 / 100`. An engineer browsing the slow-request list asks how often those requests exceed 500 ms. That fraction is `10 / 40`.

## Put the condition in the Java method

A zero denominator means we have no sample for the conditional rate. Put this method in a Java 17 class. Returning `OptionalDouble.empty()` lets the dashboard say “No slow requests”.

```java
static java.util.OptionalDouble severeAmongSlow(long[] millis) {
    long slow = 0, severe = 0;
    for (long ms : millis) {
        if (ms > 200) slow++;
        if (ms > 500) severe++;
    }
    return slow == 0 ? java.util.OptionalDouble.empty()
                     : java.util.OptionalDouble.of((double) severe / slow);
}
```

## Try the same calculation with a distribution

In the [beta example](/labs/java-prob/?case=java-prob-beta-conditional), the condition is a conversion rate above 0.2 and the target is a rate above 0.5. Every case above 0.5 also exceeds 0.2. With cumulative distribution function `F`, the fraction is `(1-F(0.5))/(1-F(0.2))`. Shape parameters 2 and 5 give about 16.69%. The variable here is a conversion rate. The latency log illustrated the counting rule.

[Commons Math 3.6.1 · RealDistribution](https://commons.apache.org/proper/commons-math/javadocs/api-3.6.1/org/apache/commons/math3/distribution/RealDistribution.html)

## One extra equals sign on the alert rule

In the [Poisson threshold comparison](/labs/java-prob/?case=java-prob-poisson-band&with=java-prob-poisson-conditional#inspect) the mean is four events per minute. Exactly six events have probability `exp(-4) × 4⁶ / 6!`, about 10.42%. Changing “more than six” to “at least six” adds roughly 104 alerts per thousand minutes.

I would feed counts of five, six and seven into the monitor. Check which table receives the six before using the distribution to plan staffing.

## Reflections

I would label each chart with its denominator. “Severe delays among all requests” and “Severe delays among slow requests” stay intelligible even in a screenshot that crops out the filters.

## A question to consider

If the log keeps only slow requests, which counter do you need to recover the rate for all requests?
