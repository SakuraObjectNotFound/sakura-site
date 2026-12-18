---
title: "Bucketing negative event offsets"
description: "Replay offsets can precede the chosen origin. Negative offsets must land in the bucket to its left."
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "重放任务的时间原点可以晚于首条事件，整除时负偏移也要落到左侧桶。"
---

With ten-second windows, second -1 belongs in the interval starting at -10. Truncating the quotient to zero puts it beside second 1.

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","59"}) {
            System.out.println(Math.floorDiv(Integer.parseInt(s),60));
        }
    }
}
```

**Output**

```text
-1
0
0
```

## The first service starts at second fifteen

An ordinary minute bucket starts at second zero. Our sampler starts fifteen seconds later. Shifting the labels on a chart leaves the underlying groups unchanged, so I check which side contains seconds fourteen and fifteen.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
for (long t : new long[]{-46, -45, 14, 15, 74, 75}) {
    long relative = t - 15;
    long id = Math.floorDiv(relative, 60);
    long start = id * 60 + 15;
    System.out.println(t + " " + start + " " + (t - start));
}
```

**Additional output**

```text
-46 -105 59
-45 -45 0
14 -45 59
15 15 0
74 15 59
75 75 0
```

Each row contains the event, the start and the offset. Fourteen still belongs to the bucket beginning at minus forty-five. Subtract the origin before taking the floor, then add it back. Every start now precedes or equals the event and every offset is below sixty.

I give neighboring buckets inclusive starts and exclusive ends and check that 75 appears once. For extreme timestamps I also check subtraction overflow. Floor division cannot repair a wrapped input.

## Sources and further reading

- [Java SE 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Wrapping a cursor backwards in a ring buffer](/blog/java-workshop-floor-slot/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Sizing a padded Base64 field](/blog/java-workshop-base64-len/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Recover the left boundary by multiplying the bucket number by its width.

## A question to consider

Which bucket contains the millisecond before time zero? How would integer division group events on either side of zero?
