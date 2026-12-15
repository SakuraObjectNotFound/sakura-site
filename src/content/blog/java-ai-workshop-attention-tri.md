---
title: "Counting visible pairs in causal attention"
description: "The first token has a very exclusive view of itself. Each position in a causal sequence can see itself and preceding tokens. Count the allowed pairs to check a small mask."
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "坐在第一排的词元只能看自己，最后一排倒是全看见了。长度为 n 的因果序列，每个位置能看见自己和前面的词元。这里计算可见位置对数，用来核对小型掩码。"
---

Archive date 2026-11-11. First published on 2026-12-12.

Each position in a causal sequence can see itself and preceding tokens. Count the allowed pairs to check a small mask.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","8"}) {
            System.out.println((long)Integer.parseInt(s)*(Integer.parseInt(s)+1L)/2);
        }
    }
}
```

## Check the output

```text
1
6
36
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Estimating bytes for one layer of a KV cache](/blog/java-ai-workshop-kv-size/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Allowed cells in a mask and memory allocated by a runtime are different measurements.

## A question to consider

Which pairs become visible when token nine arrives? Mark them on a nine-by-nine grid.
