---
title: "Computing WER from word-level edits"
description: "Can a bonus word make up for one the transcript missed? A reference transcript contains twenty words. Each substitution, deletion and insertion counts once. The input is the total word-level edits."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "转写稿少听一个词又多送一个词，能抵消吗？一段参考转写有 20 个词。替换、删除和插入各算一次，输入是这些词级错误的总数。"
---

Archive date 2026-08-20. First published on 2026-12-12.

A reference transcript contains twenty words. Each substitution, deletion and insertion counts once. The input is the total word-level edits.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","3","25"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Integer.parseInt(s)/20.0));
        }
    }
}
```

## Check the output

```text
0.00
0.15
1.25
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Turning mean negative log likelihood into perplexity](/blog/java-ai-workshop-log-proba/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Many insertions can push WER above one. Clipping to 100% hides excessively long transcripts.

## A question to consider

A reference has 20 words. If all 25 errors are insertions, how long is the transcript? What does a rate of 1.25 measure?
