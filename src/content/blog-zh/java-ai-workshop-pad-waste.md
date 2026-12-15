---
title: "把变长请求的填充量算成词元"
description: "整批请求向最长那条看齐，空座也要算钱。同一批有 3 条序列，最长的长 40。输入是批内真实词元总数，差额就是这次补齐的槽位。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-05-16，本文首次发布于 2026-12-12。

同一批有 3 条序列，最长的长 40。输入是批内真实词元总数，差额就是这次补齐的槽位。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"120","90","42"}) {
            System.out.println(3*40-Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
0
30
78
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [核对损失函数忽略了多少标签](/zh/blog/java-ai-workshop-mask-ignore/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

分桶前后应比较总补齐量，也要记录等待同长度请求的时间。

## 思考

保持请求总数不变，把最长和最短的序列拆到两个批次。需要补的词元数一定会减少吗？
