---
title: "Eight expert requests can require four loads or eight"
description: "Replay two MoE routing sequences with a Java access-ordered map and estimate how much data a small cache moves."
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","MoE","Cache"]
featured: false
draft: false
summaryZh: "把 MoE 路由记录交给 Java 的访问顺序映射，重放两种排列，估算小缓存的搬运量。"
---

Some models assign part of the computation to a few selected modules called experts. Call ours A, B, C and D. Each has its own set of parameters, or weights. Suppose the machine can hold two sets at once. To use an expert we need its weights on hand. If they’re missing, we load them.

Yesterday’s calls went ABABCDCD. Today’s go ABCDABCD. Both daily reports show two calls per expert. To work out how much data we’ll move, we need to know whether each set of weights is still there when we want it again.

[An expert-streaming experiment](https://huggingface.co/blog/moe-expert-streaming) examines repeated transfers of hot weights. [HOPE](https://huggingface.co/blog/amazon/higher-order-pruning-experts) studies interactions between experts in pruning. Together they prompted me to keep combinations and order in the trace. Our simulation covers cache replacement alone. Each letter represents one weight access.

## Fill two slots

Start empty. A hit moves the expert to the most recently used end. A miss in a full cache evicts the least recently used expert.

In the first sequence, A and B load once each and the next two accesses hit. C and D repeat the pattern. Four letters into the second sequence, only C and D remain. Bringing A back evicts C, which we will soon need again.

Save as `ExpertReplay.java` and run `java ExpertReplay.java` with JDK 17.

```java
import java.util.LinkedHashMap;

public class ExpertReplay {
    static void run(String requests, int slots) {
        var cache = new LinkedHashMap<Character,Boolean>(8, 0.75f, true);
        int misses = 0;
        for (char id : requests.toCharArray()) {
            if (cache.get(id) != null) continue;
            misses++;
            if (cache.size() == slots) cache.remove(cache.keySet().iterator().next());
            cache.put(id, true);
        }
        System.out.println(requests + " " + slots + " " + misses);
    }
    public static void main(String[] args) {
        run("ABABCDCD", 2);
        run("ABCDABCD", 2);
        run("ABCDABCD", 4);
    }
}
```

## Convert counts to bytes

The last column reads 4, 8 and 4. Each counts the times the weights were missing and had to be loaded. At 64 MiB per expert, two slots mean 256 MiB moved yesterday and 512 MiB today. The third run gives today’s trace four slots. Every access hits after the first fill.

This uses [LinkedHashMap access order](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html). Add `run("ABACB", 2);` in `main`. Run once with the original settings and again with the last constructor argument changed to `false`.

Pause at the third letter, A. In access order A has just been used, so C evicts B. The final B needs another load, making 4. In insertion order A is still the earliest arrival despite that extra use. C evicts A, leaving B in place for a total of 3 loads. The original three examples hide the difference.

Real routers often select several experts per layer. Keep layer and expert IDs together and separate cold starts from steady operation. Transfer and computation can overlap. This ledger estimates bytes. Measure latency separately.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `ExpertReplay.java`

## Reflection

Five letters, ABACB, get one eviction policy to move weights four times and the other three. The first three samples had given them identical marks. I’d start the next cache test with a short sequence that makes the policies disagree.

## A question to consider

The weights take 16, 16, 64 and 64 MiB and the budget is 80 MiB. With one 64 MiB entry loaded and another on its way, what would you track besides free slots?
