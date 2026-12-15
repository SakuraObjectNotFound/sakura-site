---
title: "束搜索扩展一步会产生多少候选"
description: "晋级名单没出来，候选席先挤满了。一步解码保留 4 条活跃假设，每条只取前 k 个后继。排序剪枝之前先数这批候选。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-12-03，本文首次发布于 2026-12-12。

一步解码保留 4 条活跃假设，每条只取前 k 个后继。排序剪枝之前先数这批候选。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","16"}) {
            System.out.println(4*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
4
16
64
```

## 候选扩展了十二次，怎么只留下三条

四条路径有一条已结束，其余每条提出四个候选。假定结束的结果单独保存，下一轮只保留全局前三名。我想知道，如果先给每个父节点各留一个名额，结果会不会一样。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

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

**新增输出**

```text
local 98
local 90
local 85
12 [98, 97, 96]
```

表里的分数已经包含父路径的贡献，每一行也提前排好了序。给父节点分配席位会丢掉 97 和 96。全局排序保留它们，却让三条路径都来自同一个父节点。多样性和累计分数在这里发生了可见的冲突。

我在跟踪记录里保留父编号、扩展数、结束数和入选编号。若最终答案很像，先看分支在哪一步合流，再决定是扩大搜索还是重新定义入选条件。

## 资料与延伸阅读

- [交叉编码重排需要多少候选对](/zh/blog/java-ai-workshop-rerank-pairs/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [因果注意力实际允许多少位置对](/zh/blog/java-ai-workshop-attention-tri/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

已经终止的假设通常有单独的处理路径，要从活跃数里区分出去。

## 思考

四条路径中有一条已经结束。如果每条活跃路径扩展四次，下一轮需要给多少个新候选打分？
