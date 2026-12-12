---
title: "Wrapping a cursor backwards in a ring buffer"
description: "Moving backwards from slot zero produces a negative index. An eight-slot ring must wrap it to the end."
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "游标从槽位零向后移动会产生负索引，八槽环需要把它折回尾部。"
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Collapsing dot segments in resource paths](/blog/java-workshop-path-normal/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
The divisor is a positive capacity. Validate that when constructing the buffer.

## A question to consider
Which of these three results would you keep first as a regression case? What input would that case still miss?
