---
title: "同样八次专家调用，为什么一次搬四份权重，一次搬八份？"
description: "把 MoE 路由记录交给 Java 的访问顺序映射，重放两种排列，估算小缓存的搬运量。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","MoE","Cache"]
featured: false
draft: false
---

机器只能同时放下两个专家。昨天的请求顺序是 ABABCDCD，今天变成 ABCDABCD。按专家统计，两天报表完全一致，每个专家各被用过两次。照着报表买带宽，很容易买少。

[专家权重流式加载的实验](https://huggingface.co/blog/moe-expert-streaming)讨论了反复搬运热门专家的代价。[HOPE 的工作](https://huggingface.co/blog/amazon/higher-order-pruning-experts)在剪枝问题中研究专家之间的相互作用。两份材料让我想保留下来的是具体组合和出现顺序。下面只模拟缓存替换，每个字母代表一次权重访问。

## 先填满两个位置

初始为空。每次命中就把该专家移到最近访问的一端。未命中时，如果已经放满，先请最久没用的专家离开。

第一串里 A、B 各搬一次，接下来的 A、B 都能直接用。换到 C、D，再各搬一次。第二串走完前四个字母后，只剩 C、D。下一个 A 一进来，后面很快要用的 C 又被请出去了。

保存为 `ExpertReplay.java`，用 JDK 17 运行 `java ExpertReplay.java`。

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

## 数完次数再换算字节

三行最后一列分别是 4、8、4。假设每份权重正好 64 MiB，两条双槽记录对应 256 MiB 和 512 MiB。把第二条的容量扩到四份，首次装满之后就都能命中了。

这里依赖 [LinkedHashMap 的访问顺序](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html)。试把构造器最后一项改为 `false`，再加入 `run("ABACB", 2)`。按访问顺序会搬 4 次，按插入顺序搬 3 次。原有三行恰好看不出这个区别。

真实路由常在同一层选择多个专家。收集记录时保留层号和专家号，分别统计冷启动与稳定阶段。传输和计算可能重叠，这张账只能估字节，耗时要另测。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `ExpertReplay.java`

## 读后有感

我喜欢把 ABACB 留作第四条记录。前三次试验都通过，仍可能连替换策略都写错。一个能分出两种实现的小输入很省调试时间。

## 思考

如果四位专家的大小分别是 16、16、64、64 MiB，缓存预算为 80 MiB，程序里「两个位置」的假设应该怎样改？
