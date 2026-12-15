---
title: "Splitting pre-epoch millisecond timestamps"
description: "Turn the clock to a millisecond before the epoch and split the result. An archive partitions records by epoch second, including millisecond values before 1970."
pubDate: 2026-03-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "把时针拨到纪元前一毫秒，秒数和余数怎么分？历史索引按秒分区，毫秒为负时仍需保留正确的 Unix 秒。"
---

Archive date 2026-03-22. First published on 2026-12-12.

An archive partitions records by epoch second, including millisecond values before 1970.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","1001"}) {
            System.out.println(Instant.ofEpochMilli(Long.parseLong(s)).getEpochSecond());
        }
    }
}
```

## Check the output

```text
-1
0
1
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Measuring a local day across a clock change](/blog/java-workshop-dst-hours/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Minus one millisecond belongs to the final slot of the previous second. Truncation toward zero changes the partition.

## A question to consider

Split one millisecond before the epoch into seconds and a non-negative remainder. Can you reconstruct −1 exactly?
