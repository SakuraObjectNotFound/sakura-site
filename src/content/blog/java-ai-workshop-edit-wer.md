---
title: "Computing WER from word-level edits"
description: "Can a bonus word make up for one the transcript missed? A reference transcript contains twenty words. Each substitution, deletion and insertion counts once. The input is the total word-level edits."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## One error in a very short recording

A two-word command contains one error. A ninety-eight-word interview also contains one. A reviewer reports more than a quarter while another reports two percent. I start by writing down the two denominators.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
double perClip = (1.0/2 + 1.0/98) / 2;
double pooled = (1.0+1) / (2+98);
System.out.printf(Locale.ROOT, "%.2f%% %.2f%%%n", perClip*100, pooled*100);
int inserted = 25;
System.out.println((20 + inserted) + " " + inserted/20.0);
```

**Additional output**

```text
25.51% 2.00%
45 1.25
```

A clip average gives the short command half the weight. Pooling edits gives it only two percent of the reference words. In the last example all twenty reference words survive and twenty-five more appear. Edit counts can exceed reference length, which allows WER above one.

For command-driven products I also track exact command matches. A long interview cannot press the right button for a failed command. Freeze punctuation, number handling and tokenization before comparing either aggregate.

## Sources and further reading

- [Hugging Face · Word error rate](https://huggingface.co/learn/audio-course/en/chapter5/evaluation)
- [Give small language groups a voice in evaluation](/blog/java-rag-macro-average/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Turning mean negative log likelihood into perplexity](/blog/java-ai-workshop-log-proba/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Many insertions can push WER above one. Clipping to 100% hides excessively long transcripts.

## A question to consider

A reference has 20 words. If all 25 errors are insertions, how long is the transcript? What does a rate of 1.25 measure?
