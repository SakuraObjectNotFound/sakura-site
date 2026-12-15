---
title: "金额作为 Map 键时的尾零"
description: "两个金额只差一个尾零，Map 给它们开了几间房？账单聚合器会同时收到 2.0 和 2.00。金额显示精度和分组键需要分别考虑。"
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-11-07，本文首次发布于 2026-12-12。

账单聚合器会同时收到 2.0 和 2.00。金额显示精度和分组键需要分别考虑。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2.0","2.00","2.01"}) {
            System.out.println(new BigDecimal(s).stripTrailingZeros().toPlainString());
        }
    }
}
```

## 核对输出

```text
2
2
2.01
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [用十进制数比较金额阈值](/zh/blog/java-workshop-decimal-sort/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

分组键可以合并数值相等的金额，原始小数位仍可用于发票展示。

## 思考

若两条金额只差一个尾零，归一化后作为键写入同一张表，哪一条记录会留下来？
