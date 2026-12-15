---
title: "把平均负对数似然换为困惑度"
description: "屏幕上的困惑度把你也看困惑了？评估器输出每个计分词元的平均自然对数损失。取指数后可以核对困惑度面板的变换方向。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 两段文字的困惑度能直接求平均吗

第一段只有一个计分词元，困惑度为 8。第二段有三个，困惑度为 2。把两张报表合成一张，常见的候选答案是 5 或 3.5。我会先回到可以逐项相加的损失。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double nll = Math.log(8) + 3 * Math.log(2);
double mean = nll / 4;
System.out.printf(Locale.ROOT, "%.4f %.4f %.4f%n",
    (8 + 2) / 2.0, (8 + 3 * 2) / 4.0, Math.exp(mean));
System.out.printf(Locale.ROOT, "%.4f%n", Math.pow(2, mean / Math.log(2)));
```

**新增输出**

```text
5.0000 3.5000 2.8284
2.8284
```

直接平均给两段同样权重。第二种虽然修正了长度，仍在已经取过指数的空间里做加法。正确合并相当于对 8×2×2×2 开四次方，约为 2.8284。用比特为单位时，换底和还原要成对出现。

我会保存损失总和、计分词元数、分词器版本和掩码约定。只留下四舍五入后的困惑度，后续既难精确合并，也难判断两次评测是否用了同一把尺。

## 资料与延伸阅读

- [Transformers · Perplexity](https://huggingface.co/docs/transformers/en/perplexity)
- [核对损失函数忽略了多少标签](/zh/blog/java-ai-workshop-mask-ignore/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从首末词元时间计算解码速度](/zh/blog/java-ai-workshop-decode-tps/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

来自不同分词器的困惑度不能直接按大小排序。计分词元的定义必须一致。

## 思考

把自然对数换成以 2 为底的对数，怎样修改还原公式，才能让第二组的困惑度仍为 2？
