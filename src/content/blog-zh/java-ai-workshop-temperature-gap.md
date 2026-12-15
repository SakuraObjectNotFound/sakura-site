---
title: "温度如何改变两个候选的赔率"
description: "分数没动，赔率怎么变了？找找温度旋钮。固定两个词元的 logit 差值为 2。温度改变差值进入指数前的缩放，从而改变两者的赔率。"
pubDate: 2026-01-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-01-16，本文首次发布于 2026-12-12。

固定两个词元的 logit 差值为 2。温度改变差值进入指数前的缩放，从而改变两者的赔率。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0.5","1","2"}) {
            System.out.println(String.format(Locale.ROOT,"%.3f",Math.exp(2/Double.parseDouble(s))));
        }
    }
}
```

## 核对输出

```text
54.598
7.389
2.718
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

这里算的是两项概率之比；给出整个词表上的单项概率还需要归一化分母。

## 思考

把两项的分数同时加 10，哪一组赔率会改变？用分数差解释一次。
