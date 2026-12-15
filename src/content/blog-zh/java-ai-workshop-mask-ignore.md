---
title: "核对损失函数忽略了多少标签"
description: "有些标签坐满了教室，却不用参加考试。训练管线用 -100 标记无需计分的位置。先数可计分标签，再解释一批损失的分母。"
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-05-03，本文首次发布于 2026-12-12。

训练管线用 -100 标记无需计分的位置。先数可计分标签，再解释一批损失的分母。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"4 -100 9","-100 -100","1 2 3"}) {
            System.out.println(Arrays.stream(s.split(" ")).filter(v -> !v.equals("-100")).count());
        }
    }
}
```

## 核对输出

```text
2
0
3
```

## 空批次要给平均损失贡献一个零吗

三批数据分别有两个、零个和一个有效标签。这里用已经计算好的单项损失代替模型前向过程。第一批是 1 和 3，最后一批是 8。中间那批的仪表盘该显示什么？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double total = 0;
int count = 0;
for (double[] values : new double[][]{{1,3},{},{8}}) {
    double sum = Arrays.stream(values).sum();
    System.out.println(values.length == 0 ? "empty" : sum / values.length);
    total += sum;
    count += values.length;
}
System.out.println(total / count);
```

**新增输出**

```text
2.0
empty
8.0
4.0
```

跳过空批再平均两个批均值会得到 5。把空批当零又会得到约 3.33。按有效标签等权，分子是 12，分母是 3，所以结果为 4。空批贡献零个样本，连平均数的席位也没有。

如果整个窗口都为空，我会报告“没有计分标签”，并检查数据切分和遮罩。采用类别权重时还得把分母改成约定的权重总和，不能继续照搬这里的计数。

## 资料与延伸阅读

- [PyTorch · CrossEntropyLoss](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)
- [梯度累积怎样换算有效批量](/zh/blog/java-ai-workshop-microbatch/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [从图像边长算出视觉 patch 序列长度](/zh/blog/java-ai-workshop-patch-count/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

全批被忽略时分母为零，需要在聚合逻辑里给出明确处理。

## 思考

一个批次有两个有效标签，另一个全被忽略。合并损失时该用哪个分母？
