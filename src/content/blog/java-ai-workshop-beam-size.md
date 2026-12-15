---
title: "Budgeting candidates for one beam-search step"
description: "Count the crowd before beam search starts sending candidates home. One decoding step has four active hypotheses. Each proposes its top k successors before global pruning."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## Twelve expansions for three surviving paths

One of four paths has finished. Three active parents each propose four children. I set completed paths aside and keep the global top three. What happens if each parent gets a guaranteed seat first?

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
int[][] scores = {{98,97,96,20},{90,70,30,10},{85,80,50,40}};
var all = new java.util.ArrayList<Integer>();
for (var row : scores) {
    for (int x : row) all.add(x);
    System.out.println("local " + row[0]);
}
all.sort(java.util.Comparator.reverseOrder());
System.out.println(all.size() + " " + all.subList(0,3));
```

**Additional output**

```text
local 98
local 90
local 85
12 [98, 97, 96]
```

The scores already include parent contributions and each row is sorted. Reserving seats drops 97 and 96. Global ranking keeps them but chooses three siblings. The example exposes a concrete tension between parent diversity and cumulative score.

I trace parent IDs, expansions, completions and winning IDs. For near-identical answers I first locate the step at which diversity vanished, then decide whether to widen the search or change selection.

## Sources and further reading

- [Counting query-document pairs for a cross-encoder](/blog/java-ai-workshop-rerank-pairs/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Counting visible pairs in causal attention](/blog/java-ai-workshop-attention-tri/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Finished hypotheses usually follow a separate path. Distinguish them from the active count.

## A question to consider

One of four beams has finished. With four extensions per active beam, how many new candidates need scoring?
