---
title: "Parsing whole counts stored with decimal zeros"
description: "The trailing zeros got a haircut. Can we recover the exact integer? A legacy report stores counts as decimal strings. A migration should accept trailing zeros and reject a genuine fraction."
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "尾巴上的零剪掉了，原来的整数还能找回来吗？旧报表把计数写成小数文本，迁移时要接受尾零并拒绝真正的小数。"
---

Archive date 2026-02-16. First published on 2026-12-12.

A legacy report stores counts as decimal strings. A migration should accept trailing zeros and reject a genuine fraction.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"12.00","0.0","-9.000"}) {
            System.out.println(new BigDecimal(s).toBigIntegerExact());
        }
    }
}
```

## Check the output

```text
12
0
-9
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Testing blank form values with nonbreaking spaces](/blog/java-workshop-blank/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Feed 12.01 into the error path as well. Silent truncation would lose part of a record.

## A question to consider

Change the fractional part of the first input to .01. Which conversion rejects it, and where would you preserve the row number?
