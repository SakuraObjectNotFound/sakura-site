---
title: "把平均负对数似然换为困惑度"
description: "屏幕上的困惑度把你也看困惑了？评估器输出每个计分词元的平均自然对数损失。取指数后可以核对困惑度面板的变换方向。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-07-30，本文首次发布于 2026-12-12。

评估器输出每个计分词元的平均自然对数损失。取指数后可以核对困惑度面板的变换方向。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","0.69314718056","1.38629436112"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Math.exp(Double.parseDouble(s))));
        }
    }
}
```

## 核对输出

```text
1.00
2.00
4.00
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从首末词元时间计算解码速度](/zh/blog/java-ai-workshop-decode-tps/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

来自不同分词器的困惑度不能直接按大小排序。计分词元的定义必须一致。

## 思考

把自然对数换成以 2 为底的对数，怎样修改还原公式，才能让第二组的困惑度仍为 2？
