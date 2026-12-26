---
title: "同样八次专家调用，为什么一次搬四份权重，一次搬八份？"
description: "把 MoE 路由记录交给 Java 的访问顺序映射，重放两种排列，估算小缓存的搬运量。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","MoE","Cache"]
featured: false
draft: false
---

有一类模型会把一部分计算分给不同的模块，每次只挑其中几个来做。这样的模块叫专家。这里给四位专家起名 A、B、C、D。每位都有一份参数，叫权重。假设机器同时只放得下两份，用到谁，谁的权重就得在手边，缺了就搬进来。

昨天的调用顺序是 ABABCDCD，今天变成 ABCDABCD。两天报表完全一致，每位专家各被用过两次。要估算得搬多少东西，还得知道上一次用过的权重在不在。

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

三行输出的最后一列是 4、8、4，数的都是没找到现成权重、得临时去搬的次数。每份按 64 MiB 算，两个位置时，昨天搬了 256 MiB，今天搬了 512 MiB。第三行给今天加到四个位置，首次装满之后就都能命中了。

这里用的是 [LinkedHashMap 的访问顺序](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/LinkedHashMap.html)。在 `main` 里加一行 `run("ABACB", 2);`，先照原样跑，再把构造器最后一项改为 `false` 跑一次。

看到第三个字母 A 时停一停。按访问顺序，刚用过 A，轮到 C 进来就得请 B 走，末尾那个 B 只好再搬一次，共 4 次。按插入顺序，A 虽然又用了一回，仍是最早进来的。C 换掉 A，B 还在，共 3 次。原有三行恰好看不出这个区别。

真实路由常在同一层选择多个专家。收集记录时保留层号和专家号，分别统计冷启动与稳定阶段。传输和计算可能重叠，这张账只能估字节，耗时要另测。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `ExpertReplay.java`

## 读后有感

ABACB 只有五个字母，却能让两套替换策略分别搬四次和三次。前三组样本给了它们一模一样的成绩单。下次给缓存加测试，我想先找一条能让两套做法吵起来的短记录。

## 思考

四份权重分别占 16、16、64、64 MiB，手里只有 80 MiB。如果已经放进一份 64 MiB 的，再来一份大文件时，光数空位够用吗？你还会记什么？
