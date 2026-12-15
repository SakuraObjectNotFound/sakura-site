---
title: "梯度累积怎样换算有效批量"
description: "显存只装得下一小份，攒几份才算一批？两个数据并行副本各处理 8 个样本，再累计若干微步才更新一次参数。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-02-07，本文首次发布于 2026-12-12。

两个数据并行副本各处理 8 个样本，再累计若干微步才更新一次参数。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","8"}) {
            System.out.println(2*8*Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
16
64
128
```

## 最后三个微步到底该除以几

每个微步合计 16 条样本，原计划攒四步。数据只够再跑三步。我拿一个标量模拟每步的平均贡献，故意让最后一步比前两步大，观察两种归一化的差异。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double[] means = {1, 1, 4};
double sum = 0;
for (double g : means) sum += g;
System.out.println(16 * means.length);
System.out.println(sum / 4 + " " + sum / means.length);
System.out.println((16 + 16 + 4 * 4) / 36.0);
```

**新增输出**

```text
48
1.5 2.0
1.3333333333333333
```

三步齐整时有 48 条样本，继续除以 4 会把平均贡献压到应有的四分之三。末行再把第三步改成只剩 4 条，按三步等权也错了。此时前两步各贡献 16，最后一步贡献 16，总共除以 36。

我会把每次参数更新对应的实际样本数写进日志，并查清框架在哪一层做了平均。这个标量试验只解释分母，不能证明带随机层的两次训练会逐位一致。

## 资料与延伸阅读

- [把变长请求的填充量算成词元](/zh/blog/java-ai-workshop-pad-waste/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [温度如何改变两个候选的赔率](/zh/blog/java-ai-workshop-temperature-gap/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

末尾不完整批次与各副本样本数不齐时，应按实际样本数加权。

## 思考

最后一轮只攒满四次计划中的三次。若立刻更新参数，这轮实际用了多少条样本？
