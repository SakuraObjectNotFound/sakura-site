---
title: "Looking up the configuration effective at a timestamp"
description: "Configuration changes at discrete times. A lookup needs the last key at or before the request."
pubDate: 2026-01-17
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "版本只在几个离散时刻切换，查询时取不晚于请求时刻的最后一个键。"
---

A discount runs throughout May and the next starts in July. A June lookup still finds the May key. Check the expiry date before applying it.

## Java 17 · `java Demo.java`

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","7"}) {
            System.out.println(new TreeSet<>(List.of(2,3,6)).floor(Integer.parseInt(s)));
        }
    }
}
```

**Output**

```text
null
3
6
```

## The nearest rule may already have expired

Rule A starts at minute two and expires at five. Rule B starts at seven. I deliberately left a gap to see whether a nearest-entry lookup would quietly extend A.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
record Rule(String name, int end) {}
var rules = new TreeMap<Integer, Rule>();
rules.put(2, new Rule("A", 5));
rules.put(7, new Rule("B", 10));
for (int t : new int[]{1, 2, 4, 5, 6, 7, 10}) {
    var e = rules.floorEntry(t);
    String value = e != null && t < e.getValue().end()
        ? e.getValue().name() : "gap";
    System.out.println(t + " " + value);
}
```

**Additional output**

```text
1 gap
2 A
4 A
5 gap
6 gap
7 B
10 gap
```

The lookup guarantees only that the start is no later than the request. At five it still finds A, but the strict end check fails. At seven B becomes eligible immediately because its start is inclusive.

This assumes disjoint intervals. Extend A to twelve and let B end at ten. At eleven A might resume, but inspecting one predecessor misses it. Reject overlaps on input or define how temporary overrides expire.

## Sources and further reading

- [Java SE 17 · TreeSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html)
- [Rebuild the document set visible on an evaluation date](/blog/java-rag-freshness/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Normalising accents before indexing a search term](/blog/java-workshop-nfc/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

A lookup before the first record returns null. Route that branch to a deliberate default.

## A question to consider

A request arrives before the first configuration takes effect. How does a missing result differ from using a default?
