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

Only two experts fit at once. Yesterday’s routing trace was ABABCDCD. Today’s reads ABCDABCD. Both daily reports show exactly two calls per expert. A bandwidth estimate based on those totals can fall short.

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

The final column reads 4, 8 and 4. At an assumed 64 MiB per expert, the two-slot runs move 256 MiB and 512 MiB. Four slots let the second sequence hit on every access after the initial fill.

The implementation uses [LinkedHashMap access order](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html). Change the last constructor argument to `false` and add `run("ABACB", 2)`. Access order gives four loads and insertion order gives three. The first three examples happen to hide this difference.

Real routers often select several experts per layer. Keep layer and expert IDs together and separate cold starts from steady operation. Transfer and computation can overlap. This ledger estimates bytes. Measure latency separately.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `ExpertReplay.java`

## Reflection

Five letters, ABACB, get one eviction policy to move weights four times and the other three. The first three samples had given them identical marks. I’d start the next cache test with a short sequence that makes the policies disagree.

## A question to consider

The weights take 16, 16, 64 and 64 MiB and the budget is 80 MiB. With one 64 MiB entry loaded and another on its way, what would you track besides free slots?
