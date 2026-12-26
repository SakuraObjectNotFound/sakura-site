---
title: "生成结果变短了，怎样分清分数变化和速度变化"
description: "从候选概率追到最后一个有效词元，用两条长度不同的输出检验计时方式。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI Engineering"]
draft: false
---
旧配置花两秒交出 40 个词元，新配置一秒就结束，却只有 15 个。要是你等的是“周末能退吗”，新答案只有“能退”，省下的一秒值不值，得看原文后面那句条件。

先把计时口径写在数字旁。若从发出请求算到最后一个词元，旧版每秒 20 个，新版每秒 15 个。若想知道第一个词元出现以后屏幕更新得多快，下面的实验固定输出 21 个词元，数的是中间 20 段间隔。两次实验用的分子和时钟都变了，别把这两个 20 填进同一栏。

回答怎么变短的？固定同一个问题和停止规则，把两份输出读到第一次分叉。假设两边都已写完“能退”，接下来一边选了句号，另一边选了“但”。就在这段相同前文之后，对照两个候选各自的分数、实际选择以及最终停止原因。若两边已经各写了好几句，再比同一位置的分数，模型读到的前文可能早就变了。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后先进入 `java-ai-workshop-decode-tps` 看计时，或进入 `java-ai-workshop-log-proba` 看分数，运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-ai-workshop-decode-tps"></span>

## 同样每秒二十个词元，谁让人多等了五秒

我从发送时刻开始记毫秒。两次请求都返回 21 个词元，首尾相隔一秒。第三次只回了一个。报表如果只留一个速度数字，会把哪段体验藏起来？

```java
for (int[] r : new int[][]{{100,1100,21},{5100,6100,21},{300,300,1}}) {
    int gaps = r[2] - 1;
    String rate = r[1] > r[0] && gaps > 0
        ? Double.toString(1000.0 * gaps / (r[1] - r[0])) : "n/a";
    System.out.println(r[0] + " " + rate + " " + r[1]);
}
```

**完整程序输出的第 4 至 6 行**

```text
100 20.0 1100
5100 20.0 6100
300 n/a 300
```

首词元已经出现，后面只剩 20 个到达间隔。用 21 做分子会把速度抬高 5%。第二行的额外五秒全部发生在开头。第三行没有任何可观测间隔，填零还会拖低整组均值。

我会另记首屏时间、末尾时间和有效速度样本数。若客户端一次收到多个词元，还要先说明时间戳对应网络分块还是模型输出，否则连间隔数都没法对齐。

完整示例 · `java-ai-workshop-decode-tps/Demo.java`

<span id="case-java-ai-workshop-log-proba"></span>

## 两段文字的困惑度能直接求平均吗

让模型逐个预测一段已知文字。轮到原文里那个词元时，模型给它的概率越小，这一步记下的损失就越大。把每步的负对数损失求平均，再用 `Math.exp` 换回去，得到的数叫困惑度。这里用自然对数。

第一段只计一个词元，困惑度为 8。第二段计三个，困惑度为 2。合并时，直接平均得到 5，按长度加权得到 3.5。为什么程序还给了第三个答案？

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","0.69314718056","1.38629436112"}) {
            System.out.println(String.format(Locale.ROOT,"%.2f",Math.exp(Double.parseDouble(s))));
        }

        double nll = Math.log(8) + 3 * Math.log(2);
        double mean = nll / 4;
        System.out.printf(Locale.ROOT, "%.4f %.4f %.4f%n",
            (8 + 2) / 2.0, (8 + 3 * 2) / 4.0, Math.exp(mean));
        System.out.printf(Locale.ROOT, "%.4f%n", Math.pow(2, mean / Math.log(2)));
    }
}
```

```text
1.00
2.00
4.00
5.0000 3.5000 2.8284
2.8284
```

前三行可以当作换算表。损失 0 对应困惑度 1，约 0.693 对应 2，约 1.386 对应 4。合并报表要倒着查，用 `Math.log` 把困惑度还原成平均损失。第一段乘 1，第二段乘 3，加起来除以 4，最后才用 `exp`。这相当于对 8 × 2 × 2 × 2 开四次方，约为 2.8284。最后一行把平均损失换成比特，再用 2 作底还原，结果相同。

我会保存损失总和、计分词元数、分词器版本和掩码约定。只留下四舍五入后的困惑度，后续既难精确合并，也难判断两次评测是否用了同一把尺。

完整示例 · `java-ai-workshop-log-proba/Demo.java`

<span id="case-java-ai-workshop-temperature-gap"></span>

## 赔率相同，第一名的概率也相同吗

候选词 A 和 B 的分数分别为 3 和 1，温度固定为 1。先把分数同时加 10，再请来一位与 A 同分的 C。如果界面只展示 A 和 B 的赔率，用户会错过什么变化？

```java
for (double[] scores : new double[][]{{3,1}, {13,11}, {13,11,13}}) {
    double sum = 0;
    for (double x : scores) sum += Math.exp(x - scores[0]);
    double odds = Math.exp(scores[0] - scores[1]);
    System.out.printf(Locale.ROOT, "%.3f %.3f%n", odds, 1 / sum);
}
```

**完整程序输出的第 4 至 6 行**

```text
7.389 0.881
7.389 0.881
7.389 0.468
```

拿第三行手算。三个分数同时减掉最高分 13，剩下 0、−2、0。用 `Math.exp` 换成权重，约为 1、0.1353、1。第一列只问 A 是 B 的几倍，按未舍入的权重算约 7.389。第二列问 A 占全部的多少，1 ÷ (1 + 0.1353 + 1) 约为 0.468。C 加进来，只改了第二道题的分母。

这里特意把最大项放在第一位。实际数据先遍历求最大值。比较两次生成的概率时，一并记录温度和过滤后还在场的候选集合，才能复现分母。

完整示例 · `java-ai-workshop-temperature-gap/Demo.java`

<span id="case-java-ai-workshop-beam-size"></span>

## 候选扩展了十二次，怎么只留下三条

四条路径有一条已结束，其余每条提出四个候选。假定结束的结果单独保存，下一轮只保留全局前三名。我想知道，如果先给每个父节点各留一个名额，结果会不会一样。

```java
int[][] scores = {{98,97,96,20},{90,70,30,10},{85,80,50,40}};
var all = new java.util.ArrayList<Integer>();
for (var row : scores) {
    for (int x : row) all.add(x);
    System.out.println("local " + row[0]);
}
all.sort(java.util.Comparator.reverseOrder());
System.out.println(all.size() + " " + all.subList(0,3));
```

**完整程序输出的第 4 至 7 行**

```text
local 98
local 90
local 85
12 [98, 97, 96]
```

表里的分数已经包含父路径的贡献，每一行也提前排好了序。给父节点分配席位会丢掉 97 和 96。全局排序保留它们，却让三条路径都来自同一个父节点。多样性和累计分数在这里发生了可见的冲突。

我在跟踪记录里保留父编号、扩展数、结束数和入选编号。若最终答案很像，先看分支在哪一步合流，再决定是扩大搜索还是修改入选条件。

完整示例 · `java-ai-workshop-beam-size/Demo.java`

<span id="case-java-ai-workshop-mask-ignore"></span>

## 空批次要给平均损失贡献一个零吗

三批数据分别有两个、零个和一个有效标签。这里用已经计算好的单项损失代替模型前向过程。第一批是 1 和 3，最后一批是 8。中间那批的仪表盘该显示什么？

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

**完整程序输出的第 4 至 7 行**

```text
2.0
empty
8.0
4.0
```

跳过空批再平均两个批均值会得到 5。把空批当零又会得到约 3.33。按有效标签等权，分子是 12，分母是 3，所以结果为 4。空批贡献零个样本，连平均数的席位也没有。

如果整个窗口都为空，我会报告“没有计分标签”，并检查数据切分和遮罩。采用类别权重时还得把分母改成约定的权重总和，不能继续照搬这里的计数。

完整示例 · `java-ai-workshop-mask-ignore/Demo.java`

## 参考资料

- [Transformers · Perplexity](https://huggingface.co/docs/transformers/en/perplexity)
- [Java 17 · Math.exp](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Java 17 · JLS 15.17.1](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1)
- [PyTorch 2.10 · CrossEntropyLoss](https://docs.pytorch.org/docs/2.10/generated/torch.nn.CrossEntropyLoss.html)
- [Java 17 · Arrays.stream](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [Java 17 · JLS 15.17.2](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2)

## 读后有感

秒表对省略号一向很宽容。我会先把两份回答的结尾翻出来，看看那句“但……”到底说了什么。要是短答把条件挪到了开头，倒该给它加一分。

## 思考

假设两次都生成了 21 个词元，首尾相隔一秒，首个词元分别等了 100 和 5100 毫秒才出现。给想早点开始读的人挑一个版本，你会把哪项时间写在每秒 20 个词元旁边？
