---
title: "把上下文长度换算成缓存页数"
description: "多写一个字，缓存可能得再租一整页。缓存以每页 16 个词元分配，相邻长度在页边界上可能相差整页。"
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把提示词占用换算成上下文百分比](/zh/blog/java-ai-workshop-token-occupancy/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

页面引用、共享前缀和碎片都会影响物理占用；此处只数一条序列需要的逻辑页。

## 思考

从 16 个词元增到 17 个会多占一页。再增加多少个词元才需要第三页？
