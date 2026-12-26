---
title: "Two incoming edges can share one loop entry in a Java compiler"
description: "Move one edge in a four-node control-flow graph and trace the path that bypasses the loop header."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","JIT","Control flow"]
featured: false
draft: false
summaryZh: "用四个节点画出两张控制流图。只移动一条边，看看哪一次可以绕过循环头。"
---

While reading [Inside Java’s account of irreducible control flow](https://inside.java/2026/12/03/irreducibility-in-jit/), draw four nodes labelled X, Y, A and B. Circle A and B. Add `A → B` and `B → A`. Each node in the circle can reach the other.

Assume a path from the start to X and another to Y, both avoiding A and B. The two arrows we are about to draw are the only ways into the circle. Draw X to A and Y to A. Cover A with a finger. Every route from outside to B is now blocked.

## Move the second arrow to B

Keep X pointing to A. Move the end of the arrow from Y to B. Cover A again and you can still reach B from Y. Cover B and X still leads to A. The two diagrams have the same number of incoming edges and different numbers of entry nodes.

Save as `LoopDoors.java` and run `java LoopDoors.java` with JDK 17.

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

Why does `B → A` get no vote in the first graph? The `if` requires a start outside the circle and an end inside it. Only `X → A` and `Y → A` qualify. The program adds A to the same set twice and prints `[A]`. In the second graph the destinations are distinct, so it prints `[A, B]`. Collect the origins instead and both runs give X and Y.

## Entry nodes and dominance

A dominates a node if every path from the program entry to that node passes through A. In the first graph A dominates B. In the second, `Y → B` supplies a counterexample. An analysis built around a single loop header now needs extra work.

We supplied the region and the reachability assumptions. A full analysis must establish reachability and examine cycles, dominance and nesting. This small function checks external entries into a given region. Timing a Java program is a separate experiment.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `LoopDoors.java`

## Reflection

I managed to draw both arrows correctly. Then I wrote X for the one from X and Y for the one from Y. Two entrances every time. I should have let my pencil travel all the way to the arrowheads. A and A. There goes one of my doors.

## A question to consider

Erase the route from the start to Y. Leave Y → B and X → A → B on the page. Starting at the entry, can you still get into B directly from outside the loop along a route that bypasses A? Which arrow should you cross out before counting entrances?
