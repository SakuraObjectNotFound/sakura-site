---
title: "从词级编辑错误还原 WER"
description: "转写稿少听一个词又多送一个词，能抵消吗？一段参考转写有 20 个词。替换、删除和插入各算一次，输入是这些词级错误的总数。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-08-20，本文首次发布于 2026-12-12。

一段参考转写有 20 个词。替换、删除和插入各算一次，输入是这些词级错误的总数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","3","25"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Integer.parseInt(s)/20.0));
        }
    }
}
```

## 核对输出

```text
0.00
0.15
1.25
```

## 短录音的一处错，能把平均值推多远

一条两词口令错了一个词，一段 98 词的访谈也错一个词。测试同事给出两个错误率，一个超过四分之一，一个只有百分之二。我先分别算出两条录音的分母。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double perClip = (1.0/2 + 1.0/98) / 2;
double pooled = (1.0+1) / (2+98);
System.out.printf(Locale.ROOT, "%.2f%% %.2f%%%n", perClip*100, pooled*100);
int inserted = 25;
System.out.println((20 + inserted) + " " + inserted/20.0);
```

**新增输出**

```text
25.51% 2.00%
45 1.25
```

按录音平均时，两词口令拿走一半权重。汇总编辑次数再除参考词总数时，它只贡献 2% 的分母。最后一行把二十词原稿完整保留，再插入二十五词。错误次数可以超过参考长度，所以 WER 能大于一。

如果产品靠口令触发操作，我还会单列整句正确率。访谈再长，也替那条错掉的指令按不了正确按钮。两种口径都要先固定标点、数字和分词规则。

## 资料与延伸阅读

- [Hugging Face · Word error rate](https://huggingface.co/learn/audio-course/en/chapter5/evaluation)
- [让小语种也进入评测平均数](/zh/blog/java-rag-macro-average/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把平均负对数似然换为困惑度](/zh/blog/java-ai-workshop-log-proba/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

大量插入时 WER 可以大于一；强行裁到 100% 会掩盖过长转写。

## 思考

参考文本有 20 个词。假如 25 处错误全是插入，转写稿共有多少个词？还能把 1.25 理解成错词的占比吗？
