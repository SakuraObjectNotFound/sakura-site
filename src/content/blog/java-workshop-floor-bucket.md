---
title: "Bucketing negative event offsets"
description: "One step left of zero, which time bucket catches the event? Replay offsets can precede the chosen origin. Negative offsets must land in the bucket to its left."
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "时间戳往零左边迈一步，该坐进哪个时间桶？重放任务的时间原点可以晚于首条事件，整除时负偏移也要落到左侧桶。"
---

Archive date 2026-07-21. First published on 2026-12-12.

Replay offsets can precede the chosen origin. Negative offsets must land in the bucket to its left.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","59"}) {
            System.out.println(Math.floorDiv(Integer.parseInt(s),60));
        }
    }
}
```

## Check the output

```text
-1
0
0
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Sizing a padded Base64 field](/blog/java-workshop-base64-len/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Recover the left boundary by multiplying the bucket number by its width.

## A question to consider

Which bucket contains the millisecond before time zero? How would integer division group events on either side of zero?
