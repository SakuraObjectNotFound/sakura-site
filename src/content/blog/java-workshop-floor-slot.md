---
title: "Wrapping a cursor backwards in a ring buffer"
description: "Step back from seat zero on a circle. Seat minus one is missing. Moving backwards from slot zero produces a negative index. An eight-slot ring must wrap it to the end."
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "从零号座位往后退一步，环形队伍可没有负一号。游标从槽位零向后移动会产生负索引，八槽环需要把它折回尾部。"
---

Archive date 2026-06-10. First published on 2026-12-12.

Moving backwards from slot zero produces a negative index. An eight-slot ring must wrap it to the end.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","8","-9"}) {
            System.out.println(Math.floorMod(Integer.parseInt(s),8));
        }
    }
}
```

## Check the output

```text
7
0
7
```

## Three occupants of the same slot

An eight-slot array retains recent messages. A reader asks for sequence two after a full lap, when slot two holds message ten. I keep one extra number per slot to identify the write that produced its contents.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
long[] tag = new long[8];
for (long seq = 0; seq <= 18; seq++)
    tag[Math.floorMod(seq, tag.length)] = seq;
for (long wanted : new long[]{2, 10, 11, 18}) {
    int slot = Math.floorMod(wanted, tag.length);
    System.out.println(wanted + " " + slot + " " + (tag[slot] == wanted));
}
```

**Additional output**

```text
2 2 false
10 2 false
11 3 true
18 2 true
```

After writes zero through eighteen, only eleven through eighteen survive. Two, ten and eighteen share remainder two. Only the last tag matches. Modulo chooses an address and the tag tells us whether that address still holds the requested generation.

I initialize empty slots to an invalid sequence so default zeros cannot impersonate message zero. This example finishes writing before reading. Concurrent readers need the tag and payload published together.

## Sources and further reading

- [Java SE 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Find a gap in a session replay](/blog/java-session-sequence/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Collapsing dot segments in resource paths](/blog/java-workshop-path-normal/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

The divisor is a positive capacity. Validate that when constructing the buffer.

## A question to consider

From slot zero, would nine steps backwards land on the same slot as one step backwards?
