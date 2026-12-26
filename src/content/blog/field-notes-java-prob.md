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

A zero denominator means we have no sample for the conditional rate. Save this as `SlowRequests.java` and run `java SlowRequests.java` in the same directory with JDK 17. Expect `0.5`, `no sample` and `0.0` on separate lines. Returning `OptionalDouble.empty()` lets the dashboard say “No slow requests”.

```java
class SlowRequests {
    static java.util.OptionalDouble severeAmongSlow(long[] millis) {
        long slow = 0, severe = 0;
        for (long ms : millis) {
            if (ms > 200) slow++;
            if (ms > 500) severe++;
        }
        return slow == 0 ? java.util.OptionalDouble.empty()
                         : java.util.OptionalDouble.of((double) severe / slow);
    }

    public static void main(String[] args) {
        for (long[] sample : new long[][] {{200, 500, 501}, {200}, {500}}) {
            var rate = severeAmongSlow(sample);
            System.out.println(rate.isPresent() ? rate.getAsDouble() : "no sample");
        }
    }
}
```

Start with `200, 500, 501` in the array. The first request misses the slow list, the second makes only that list and the third crosses both thresholds. Expect 0.5 because one of the two slow requests took more than 500 ms. Pass just 200 next and expect an empty result. Pass just 500 and this time expect zero.

## Try the same calculation with a distribution

The [beta example](/labs/java-prob/?case=java-prob-beta-conditional) asks a different question. Given that the conversion rate exceeds 0.2, how likely is it to exceed 0.5?

With a hundred observations we could count twice as before. Here we have a distribution instead. Its cumulative probability `F(0.2)` tells us the chance of a rate at or below 0.2. That leaves `1-F(0.2)` above 0.2. Within that group, the share of the original population above 0.5 is `1-F(0.5)`. Divide to get `(1-F(0.5))/(1-F(0.2))`. With shape parameters 2 and 5 the result is about 16.69%.

[Commons Math 3.6.1 · RealDistribution](https://commons.apache.org/proper/commons-math/javadocs/api-3.6.1/org/apache/commons/math3/distribution/RealDistribution.html)

## One extra equals sign on the alert rule

In the [Poisson threshold comparison](/labs/java-prob/?case=java-prob-poisson-band&with=java-prob-poisson-conditional#inspect) the mean is four events per minute. Exactly six events have probability `exp(-4) × 4⁶ / 6!`, about 10.42%. With one check per minute, changing “more than six” to “at least six” yields about 104 additional minutes above the threshold per thousand minutes on average. That translates to 104 extra alerts only if the monitor sends one per qualifying minute without grouping or suppression.

I would feed counts of five, six and seven into the monitor. Check which table receives the six before using the distribution to plan staffing.

## Reflections

Two neat little 0% labels would save room. But one chart has only a 200 ms request and the other only a 500 ms request. Ask how many slow requests each chart has and it turns out one doesn’t even have a group to measure.

## A question to consider

Among slow requests, what fraction exceed 500 ms? The observations are 200, 500 and 501 ms. Change the definition of slow from “over 200 ms” to “at least 200 ms.” How many requests are in the denominator before and after? The fraction fell. Which request got faster?
