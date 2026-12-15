---
title: "把上下文长度换算成缓存页数"
description: "多写一个字，缓存可能得再租一整页。缓存以每页 16 个词元分配，相邻长度在页边界上可能相差整页。"
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-10-11，本文首次发布于 2026-12-12。

缓存以每页 16 个词元分配，相邻长度在页边界上可能相差整页。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"16","17","0"}) {
            System.out.println((Integer.parseInt(s)+15L)/16);
        }
    }
}
```

## 核对输出

```text
1
2
0
```

## 一页能放下的总量，分给四个人却要四页

四个请求分别有 1、1、1、13 个词元。调度器看到总数 16，刚好够一页。我按请求独占页面重新算一遍，再让每条请求分别增长 1、3、4 个词元，观察变化。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (int extra : new int[]{0, 1, 3, 4}) {
    long used = 0, pages = 0;
    for (int n : new int[]{1, 1, 1, 13}) {
        used += n + extra;
        pages += (n + extra + 15L) / 16;
    }
    System.out.println(used + " " + pages + " " + (pages * 16 - used));
}
```

**新增输出**

```text
16 4 48
20 4 44
28 4 36
32 5 48
```

第三列是已分配却还没用的槽位。最后一次总量只加了四个，最长那条却从 16 跨到 17，需要新开一页。其他三条空出的空间不能直接借给它。先求和再向上取整会漏掉每条序列的尾页。

上线估容量时我会保存长度分布和同时活跃的请求数。启用前缀共享后，同一物理页只能记一次，另外保留引用关系，方便解释为什么释放一条请求没有立刻回收整页。

## 资料与延伸阅读

- [PagedAttention · Kwon et al.](https://arxiv.org/abs/2309.06180)
- [为单层注意力缓存估算字节数](/zh/blog/java-ai-workshop-kv-size/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把提示词占用换算成上下文百分比](/zh/blog/java-ai-workshop-token-occupancy/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

页面引用、共享前缀和碎片都会影响物理占用；此处只数一条序列需要的逻辑页。

## 思考

从 16 个词元增到 17 个会多占一页。再增加多少个词元才需要第三页？
