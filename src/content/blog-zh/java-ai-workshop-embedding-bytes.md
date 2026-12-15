---
title: "给向量索引估算原始载荷"
description: "向量还没装进索引，先称一次净重。每个维度以 float32 表示，先算单个向量的数值载荷，再去比较索引占用。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-08-27，本文首次发布于 2026-12-12。

每个维度以 float32 表示，先算单个向量的数值载荷，再去比较索引占用。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"128","768","1536"}) {
            System.out.println(4L*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
512
3072
6144
```

## 新索引能装下，切换当天为何还会满盘

我给一百万条 768 维向量做一次精度迁移。旧版每维四字节，新版两字节。为了能回退，两个版本至少要同时存在一段时间。采购表上最应该圈出的究竟是哪一行？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
long elements = 1_000_000L * 768;
long oldBytes = elements * 4, newBytes = elements * 2;
for (long bytes : new long[]{oldBytes, newBytes, oldBytes + newBytes})
    System.out.printf(java.util.Locale.ROOT, "%d %.3f GiB%n",
        bytes, bytes / 1073741824.0);
System.out.println(1_000_000 * 768 * 4);
```

**新增输出**

```text
3072000000 2.861 GiB
1536000000 1.431 GiB
4608000000 4.292 GiB
-1222967296
```

新版稳态节约 1,536,000,000 字节，迁移高峰的向量本体却要 4.292 GiB。末行故意去掉长整数后缀，中间的乘法已经溢出。即使把最终结果赋给长整数，失去的高位也不会回来。

我的容量表会再给文档编号、索引结构、构建临时文件各留一行，拿一批真实分片测量。压缩向量后的召回变化另做对照，节约字节本身不能替结果质量背书。

## 资料与延伸阅读

- [在切换向量索引前核对主键覆盖](/zh/blog/java-embedding-index-cutover/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从词级编辑错误还原 WER](/zh/blog/java-ai-workshop-edit-wer/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

图索引的边、记录 ID 和对齐开销都应另外统计。

## 思考

一百万条 768 维向量从每维四字节改成两字节，原始数据少了多少字节？哪些索引开销仍然保留？
