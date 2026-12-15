---
title: "核对损失函数忽略了多少标签"
description: "有些标签坐满了教室，却不用参加考试。训练管线用 -100 标记无需计分的位置。先数可计分标签，再解释一批损失的分母。"
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-05-03，本文首次发布于 2026-12-12。

训练管线用 -100 标记无需计分的位置。先数可计分标签，再解释一批损失的分母。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"4 -100 9","-100 -100","1 2 3"}) {
            System.out.println(Arrays.stream(s.split(" ")).filter(v -> !v.equals("-100")).count());
        }
    }
}
```

## 核对输出

```text
2
0
3
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从图像边长算出视觉 patch 序列长度](/zh/blog/java-ai-workshop-patch-count/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

全批被忽略时分母为零，需要在聚合逻辑里给出明确处理。

## 思考

一个批次有两个有效标签，另一个全被忽略。合并损失时该用哪个分母？
