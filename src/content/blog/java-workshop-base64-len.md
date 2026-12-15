---
title: "Sizing a padded Base64 field"
description: "The trailing equals signs need seats too. A fixed-width export stores Base64 text. Account for three-byte groups and padding before choosing the width."
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "末尾那两个等号也要坐车，字段宽度留够了吗？固定宽度导出字段存入 Base64 前要考虑三字节分组和填充。"
---

Archive date 2026-07-14. First published on 2026-12-12.

A fixed-width export stores Base64 text. Account for three-byte groups and padding before choosing the width.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"A","ABC","ABCD"}) {
            System.out.println(Base64.getEncoder().encodeToString(s.getBytes(StandardCharsets.UTF_8)).length());
        }
    }
}
```

## Check the output

```text
4
4
8
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Wrapping a cursor backwards in a ring buffer](/blog/java-workshop-floor-slot/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Removing padding or inserting line breaks changes the length contract.

## A question to consider

One byte and two bytes both encode to four characters. How does the trailing padding distinguish them?
