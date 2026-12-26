---
title: "Two thresholds, two denominators and one batch of samples"
description: "Of 100 requests, 40 exceed 200 ms and ten exceed 500 ms. Choose the denominator for a conditional probability."
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["Java", "Probability", "Commons Math"]
draft: false
featured: false
summaryZh: "从一百条请求里筛出超过 200 毫秒的四十条。再问超过 500 毫秒的十条占哪一组的几成。"
---

One dashboard says 10%. Another says 25%. They cover the same minute and even agree on the ID of the slowest request. Start by counting the requests each chart admits.

## Split the log into three buckets

Out of 100 requests, 60 finish within 200 ms, 30 fall in `(200, 500]` and 10 exceed 500 ms. A product manager asks what fraction of all requests took more than 500 ms. That’s `10 / 100`. An engineer looks only at requests slower than 200 ms. Of those, `10 / 40` took more than 500 ms. The same ten requests appear in both numerators.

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

In the [Poisson threshold comparison](/labs/java-prob/?case=java-prob-poisson-band&with=java-prob-poisson-conditional#inspect) the mean is four events per minute. Exactly six events have probability `exp(-4) × 4⁶ / 6!`, about 10.42%. With one check per minute, changing “more than six” to “at least six” yields about 104 additional minutes above the threshold per thousand minutes on average. That translates to 104 extra alerts only if the monitor sends one per qualifying minute without grouping or suppression.

I would feed counts of five, six and seven into the monitor. Check which table receives the six before using the distribution to plan staffing.

## Reflections

Ten percent in the meeting, a quarter in the write-up. I want to pan both screenshots to the left and see who cropped out the filter. Those forty slow requests make quite a different denominator.

## A question to consider

You’re posting the 10% and 25% figures from the same minute in a group chat without screenshots. How would you caption each number so a colleague could tell which requests counted and redo the division?
