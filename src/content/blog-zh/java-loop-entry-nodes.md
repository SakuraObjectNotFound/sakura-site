---
title: "Java 即时编译里的循环入口，为什么两条箭头只算一个？"
description: "用四个节点画出两张控制流图。只移动一条边，看看哪一次可以绕过循环头。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","JIT","Control flow"]
featured: false
draft: false
---

读 [Inside Java 关于不可归约控制流的研究记录](https://inside.java/2026/12/03/irreducibility-in-jit/)时，可以先拿一张纸写下 X、Y、A、B。把 A 和 B 圈起来，画上 `A → B` 和 `B → A`。两个点可以互相到达，这个圈就是今天要观察的区域。

假定从程序入口到 X、Y 各有一条不经过 A 或 B 的路径，而且圈外没有其他边直接进入这个圈。先从 X 画一条边到 A，再从 Y 画一条边到 A。用手挡住 A，试着从圈外走到 B。路全断了。

## 把第二条线移到 B

保持 X 指向 A，把 Y 的终点改成 B。现在即使挡住 A，仍能从 Y 进到 B。反过来挡住 B，X 也能走到 A。两张图的入边数量相同，能从外部直接踏入的节点数却变了。

保存为 `LoopDoors.java`，用 JDK 17 运行 `java LoopDoors.java`。

```java
import java.util.*;

public class LoopDoors {
    record Edge(String from, String to) {}
    static Set<String> entries(List<Edge> edges, Set<String> loop) {
        var result = new TreeSet<String>();
        for (var e : edges)
            if (!loop.contains(e.from()) && loop.contains(e.to()))
                result.add(e.to());
        return result;
    }
    public static void main(String[] args) {
        var region = Set.of("A", "B");
        for (String target : List.of("A", "B")) {
            var graph = List.of(new Edge("X","A"), new Edge("Y",target),
                                new Edge("A","B"), new Edge("B","A"));
            System.out.println(entries(graph, region));
        }
    }
}
```

第一张图里，`B → A` 也指向 A，为什么没算它？沿着 `if` 读，起点得在圈外，终点得在圈里。只有 `X → A`、`Y → A` 过关。程序把 A 往同一个集合里放了两回，打印出来只有 `[A]`。第二张图里放进去的是两个不同的终点，输出 `[A, B]`。若改成收集起点，两次都会得到 X、Y。

## 入口和支配关系

如果从程序入口到某个节点的每一条路径都经过 A，就说 A 支配该节点。第一张图里 A 支配 B，第二张图里 `Y → B` 提供了一个反例。这解释了依赖单一循环头的分析，在第二张图上为什么需要额外处理。

练习已经给出了区域和可达性。面对完整图，还要先找出可达节点，再分析环、支配关系以及可能的嵌套。这个小函数只负责检查给定区域的外部入口，也无法据此预测某段 Java 程序的运行时间。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `LoopDoors.java`

## 读后有感

这两笔我都画得挺准。错在记账，箭从 X 来记个 X，从 Y 来记个 Y，数来数去，永远两个入口。笔尖往前多走一截，落到两个 A 上，纸上总算给我省下一扇门。

## 思考

擦掉从起点通往 Y 的路，留下 Y → B 和 X → A → B。现在不经过 A，还能从起点出发、从圈外直接进入 B 吗？数入口前该先划掉哪条箭头？
