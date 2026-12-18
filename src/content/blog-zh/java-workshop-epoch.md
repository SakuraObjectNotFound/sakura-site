---
title: "把负时间戳拆成秒与毫秒"
description: "历史索引按秒分区，毫秒为负时仍需保留正确的 Unix 秒。"
pubDate: 2026-03-22
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

纪元前一毫秒还在上一秒内。把它记成第 -1 秒的第 999 毫秒，两部分相加就能还原原始时间戳。

## Java 17 · `java Demo.java`

```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","1001"}) {
            System.out.println(Instant.ofEpochMilli(Long.parseLong(s)).getEpochSecond());
        }
    }
}
```

**输出**

```text
-1
0
1
```

## 一毫秒怎样被挪到下一秒

历史事件的交换格式有两个字段，整秒和 0 到 999 的毫秒偏移。我故意把向零取整的商与非负余数拼在一起，看看一次看似无害的修正会丢掉什么。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
for (long ms : new long[]{-1001, -1000, -1, 1}) {
    long s = Math.floorDiv(ms, 1000);
    long r = Math.floorMod(ms, 1000);
    long mixed = ms / 1000 * 1000 + r;
    System.out.println(s + " " + r + " " + (mixed - ms));
    if (Instant.ofEpochSecond(s, r * 1000000).toEpochMilli() != ms)
        throw new AssertionError(ms);
}
```

**新增输出**

```text
-2 999 1000
-1 0 0
-1 999 1000
0 1 0
```

第三列是错误拼法引入的偏移。两个负的非整秒输入都晚了一秒，恰好负一秒却完全正常。把余数调成 999 的同时，商也要借走一秒，否则两列来自不同的划分规则。

我用往返转换检查值，再单独断言偏移的范围。只做往返，某些接受负偏移的内部实现也会通过，到对接只收非负数的系统时才露馅。

## 资料与延伸阅读

- [Java SE 17 · Instant](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Instant.html)
- [把负数事件时间放入正确的桶](/zh/blog/java-workshop-floor-bucket/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [纽约换钟日到底有多少小时](/zh/blog/java-workshop-dst-hours/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

负一毫秒属于此前一秒的最后位置；简单向零截断会改变分区。

## 思考

把纪元前一毫秒拆成整秒和非负毫秒余数，再合回去，能否精确还原为 −1？
