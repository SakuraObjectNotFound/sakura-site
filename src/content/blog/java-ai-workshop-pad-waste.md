---
title: "Counting padding waste in a variable-length batch"
description: "When every request dresses up to the longest one, count the padding. Three sequences share a batch of width 40. Subtract the genuine token count from allocated slots to measure padding."
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "整批请求向最长那条看齐，空座也要算钱。同一批有 3 条序列，最长的长 40。输入是批内真实词元总数，差额就是这次补齐的槽位。"
---

Archive date 2026-05-16. First published on 2026-12-12.

Three sequences share a batch of width 40. Subtract the genuine token count from allocated slots to measure padding.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"120","90","42"}) {
            System.out.println(3*40-Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
0
30
78
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting ignored labels before reducing a loss](/blog/java-ai-workshop-mask-ignore/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Compare total padding across bucket policies and record time spent waiting for similar lengths.

## A question to consider

Split the shortest and longest sequences into different batches. Can you find a split that saves no padding?
