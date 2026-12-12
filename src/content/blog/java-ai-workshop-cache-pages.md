---
title: "Allocating whole cache pages for a sequence"
description: "A cache allocates pages of sixteen tokens. Adjacent sequence lengths can differ by a whole allocated page."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "缓存以每页 16 个词元分配，相邻长度在页边界上可能相差整页。"
---

Archive date 2026-10-11. First published on 2026-12-12.

A cache allocates pages of sixteen tokens. Adjacent sequence lengths can differ by a whole allocated page.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"16","17","0"}) {
            System.out.println((Integer.parseInt(s)+15L)/16);
        }
    }
}
```

## Check the output

```text
1
2
0
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Measuring prompt occupancy against a context window](/blog/java-ai-workshop-token-occupancy/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
References, prefix sharing and fragmentation affect physical use. This counts logical pages for one sequence.

## A question to consider
Which of these three results would you keep first as a regression case? What input would that case still miss?
