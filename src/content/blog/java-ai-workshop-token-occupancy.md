---
title: "Measuring prompt occupancy against a context window"
description: "The prompt arrived early and saved a few seats. How many are left? A UI shows how much of a 4,096-token window a prompt uses before sending. Start with the actual tokenizer count."
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "提示词先把座位占了，留给回答的还有多少？同一个 4096 词元窗口，界面需要在用户发送前展示已用百分比。例子只接收分词器给出的实际计数。"
---

Archive date 2026-09-11. First published on 2026-12-12.

A UI shows how much of a 4,096-token window a prompt uses before sending. Start with the actual tokenizer count.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1024","2048","4096"}) {
            System.out.println(100L * Integer.parseInt(s) / 4096);
        }
    }
}
```

## Check the output

```text
25
50
100
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting complete frames in unpadded audio](/blog/java-ai-workshop-audio-frames/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

This is an integer percentage. Use the raw count for admission and the rounded number for display.

## A question to consider

The prompt fills the context window. Where could you reclaim 512 tokens for a reply while keeping the original question?
