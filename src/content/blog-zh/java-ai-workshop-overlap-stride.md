---
title: "切块重叠时算清下一块起点"
description: "分块器每块放 128 个词元。重叠配置会改变每个新块真正增加的词元数。"
pubDate: 2026-06-24
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

第一块覆盖下标 0 到 99，第二块要沿用末尾 20 个词元。沿着下标往回数，第二块的首项是 80。

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","32","96"}) {
            System.out.println(128 - Integer.parseInt(s));
        }
    }
}
```

**输出**

```text
128
96
32
```

## 最后一块恰好到头，还需要再切吗

索引中有一段重复的页脚，每次检索都占两个名额。先用一篇只有 224 个词元的文档复现。块长 128，重叠 32，试着写出每块的左右边界，右端点不包含在内。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
int size = 128, length = 224;
for (int overlap : new int[]{32, 128}) {
    if (overlap < 0 || overlap >= size) {
        System.out.println("invalid");
        continue;
    }
    for (int start = 0; start < length; start += size - overlap) {
        int end = Math.min(start + size, length);
        System.out.println(start + ".." + end);
        if (end == length) break;
    }
}
```

**新增输出**

```text
0..128
96..224
invalid
```

第二块从 96 开始，到 224 已经收齐全文。只按起点是否越界来循环还会切出 192 到 224，这 32 个词元完全包含在上一块里。另一组让重叠等于块长，步长变成零，入口检查提前拦住了死循环。

把总长度改成 225，第三块就有了存在的理由。我的测试会同时断言相邻块没有空洞、每块至少带来一个新词元、空文档零输出。

## 资料与延伸阅读

- [别让重叠切片重复占满上下文](/zh/blog/java-rag-duplicate-chunks/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [交叉编码重排需要多少候选对](/zh/blog/java-ai-workshop-rerank-pairs/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

重叠达到块长后步长为零，配置读取阶段就需要检查这个边界。

## 思考

重叠长度等于块长时，下一块的起点在哪里？怎样让循环在第一次切块前发现这个输入？
