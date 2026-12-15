---
title: "Decoding an insertion point from binary search"
description: "A negative search result comes with surprisingly good parking directions. A sorted index needs an insertion position for absent keys. The negative search result encodes that position."
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "二分查找回了个负数，里面竟然藏着插队指南。有序索引查不到键时仍需要插入位置，负返回值中已经编码了这个位置。"
---

Archive date 2026-10-09. First published on 2026-12-12.

A sorted index needs an insertion position for absent keys. The negative search result encodes that position.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","9"}) {
            System.out.println(Arrays.binarySearch(new int[]{2,5,8},Integer.parseInt(s)));
        }
    }
}
```

## Check the output

```text
-1
-2
-4
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Reading the minute field from a duration](/blog/java-workshop-duration-part/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

For a negative result r the insertion index is -r-1. Define a tie policy for keys already present.

## A question to consider

Search an empty array. What are the return value and insertion point? With duplicate keys, would a hit identify the leftmost entry?
