---
title: "Budgeting candidates for one beam-search step"
description: "Count the crowd before beam search starts sending candidates home. One decoding step has four active hypotheses. Each proposes its top k successors before global pruning."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "晋级名单没出来，候选席先挤满了。一步解码保留 4 条活跃假设，每条只取前 k 个后继。排序剪枝之前先数这批候选。"
---

Archive date 2026-12-03. First published on 2026-12-12.

One decoding step has four active hypotheses. Each proposes its top k successors before global pruning.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","16"}) {
            System.out.println(4*Integer.parseInt(s));
        }
    }
}
```

## Check the output

```text
4
16
64
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting visible pairs in causal attention](/blog/java-ai-workshop-attention-tri/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Finished hypotheses usually follow a separate path. Distinguish them from the active count.

## A question to consider

One of four beams has finished. With four extensions per active beam, how many new candidates need scoring?
