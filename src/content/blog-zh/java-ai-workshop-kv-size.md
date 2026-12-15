---
title: "为单层注意力缓存估算字节数"
description: "聊得越久，显存越想看一眼账单。一个序列、8 个 KV 头、每头 64 个元素，键和值都用两字节元素。变的只有历史长度。"
pubDate: 2026-10-19
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-10-19，本文首次发布于 2026-12-12。

一个序列、8 个 KV 头、每头 64 个元素，键和值都用两字节元素。变的只有历史长度。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","128","512"}) {
            System.out.println(2L*8*64*2*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
2048
262144
1048576
```

## 同样的两条序列，排布方式多花了多少缓存

两条请求的历史长度分别是 512 和 128。假设 32 层配置相同，缓存既不共享也不压缩。我分别按真实长度分配和按最长长度给两条都留足空间。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
long perToken = 2L * 8 * 64 * 2 * 32;
long packed = (512 + 128) * perToken;
long rectangle = 2 * 512 * perToken;
for (long b : new long[]{packed, rectangle, rectangle - packed})
    System.out.println(b / (1L << 20) + " MiB");
```

**新增输出**

```text
40 MiB
64 MiB
24 MiB
```

每个词元跨层累计 65,536 字节，开头的 2 数键和值，靠后的 2 才是元素宽度。第二条请求多领了 384 个位置，乘起来正好是差额 24 MiB。若误把查询头数代入，这三行会一起偏离。

我会在固定批量下只改变第二条长度。若实测呈阶梯状增长，就去核对页大小和预分配策略。模型权重、工作区和分配器保留空间仍需另计。

## 资料与延伸阅读

- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把上下文长度换算成缓存页数](/zh/blog/java-ai-workshop-cache-pages/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

实际分配可能包含分页、对齐和批次空位。这行算式给出的是单层有效载荷。

## 思考

把 512 个词元对应的单层结果乘以 32 层，得到多少 MiB？如果有两条独立序列，哪一项还要再乘二？
