---
title: "自动处理多少才划算？用错判代价挑分类阈值"
description: "把精确率、覆盖率、校准和人审成本放进同一份影子评估。"
pubDate: "2026-12-22"
updatedDate: "2026-12-27"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Decision Models", "AI News", "langchain4j"]
draft: false
---

一百张工单，分数够高的自动放行，余下的交给人看。假定人能纠正所有错误，看一张花 2 元，自动错放一张损失 20 元。把放行门槛往上挪，能省钱吗？

甲放行 80 张，错 4 张，花费是 20 × 2 + 4 × 20 = 120 元。乙只放行 60 张，错 1 张，花费是 40 × 2 + 1 × 20 = 100 元。乙多付了 40 元复核费，少赔了 60 元。若错放一张只赔 10 元，少犯三次错就抵不了多付的复核费了。

换个问法，错放一单损失多少时，两套方案一样贵？设损失为 L 元。甲的成本是 40 + 4L，乙是 80 + L。两式相等时 L = 40/3，约为 13.33 元。若损失只能估到 12 至 15 元，现有数据还不足以选出一套始终更便宜的方案。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-decision-coverage`，运行 `java DecisionCoverage.java`，把结果和 `expected.txt` 比对。实验包里有六组带文件路径的算例。最后一节的人工复核区间要用业务样本另测，尤其要记录落在边界上的工单。

<span id="case-java-decision-coverage"></span>

## 复核单少了，为什么还要多排一个班

上午有四件复核单，每件看两分钟。下午只有两件，但每件要调出原始凭证，平均九分钟。假设每个时段只安排了十二分钟的人工容量，先估算哪个时段会积压。

```java
import java.util.*;

public class DecisionCoverage {
  static long workload(List<String> decisions) {
    return decisions.stream().filter("review"::equals).count();
  }

  public static void main(String[] args) {
    var actual1 = workload(List.of("review", "accept", "review"));
    if (!Objects.equals(actual1, 2L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = workload(List.of("accept"));
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    long backlog = 0;
    for (int[] shift : new int[][]{{4,2}, {2,9}, {1,3}}) {
        long count = workload(java.util.Collections.nCopies(shift[0], "review"));
        long minutes = count * shift[1];
        backlog = Math.max(0, backlog + minutes - 12);
        System.out.println(count + " " + minutes + " " + backlog);
    }
  }
}
```

```text
2
0
4 8 0
2 18 6
1 3 0
```

三列依次是件数、新增工作分钟和剩余工作分钟。上午闲下来的四分钟无法搬到下午，下午结束还差六分钟。第三班把积压与新来的三分钟一起做完。全天容量 36 分钟大于需求 29 分钟，中途依然有人等。

这是允许工作跨班接续的估算。若一单必须由同一人连续处理，就得保留每单时长和到达时刻，按先后顺序排一次班，再看最老那单等了多久。

完整示例 · `java-decision-coverage/DecisionCoverage.java`

<span id="case-java-decision-precision"></span>

## 各抽十单，为什么九成准确还会低估

自动放行的一千单里，九百单来自常规队列，一百单来自特殊队列。每组随机抽十单，分别发现零次和两次错放。把两组直接相加得到九成，这个数适合写进全站报告吗？

```java
double routine = precision(10, 0).orElseThrow();
double special = precision(8, 2).orElseThrow();
double estimate = (900 * routine + 100 * special) / 1000;
System.out.println(precision(18, 2).orElseThrow());
System.out.println(estimate);
System.out.println(precision(0, 0).isPresent());
```

**完整程序输出的第 3 至 5 行**

```text
0.9
0.98
false
```

抽样表里特殊单占一半，实际放行中只占一成。按队列规模还原，预计常规单有 900 单正确，特殊单有 80 单正确。98% 是按样本推算的点估计，十单全对仍可能来自有错误的队列。

同时报告每层的放行量、抽样量和错放数。某层一单没审时，保留缺失状态并追加样本，别把它填成满分。被拒绝的单子要另抽，才能研究漏放。

完整示例 · `java-decision-precision/DecisionPrecision.java`

<span id="case-java-decision-cost"></span>

## 多拦下六个好请求，能换回多少损失

同一份人工标注上，宽松策略错放 3 次、错拒 2 次，严格策略错放 1 次、错拒 8 次。产品同学说严格策略总共错得更多。我们能算出在哪个价位该换策略吗？

```java
System.out.println(cost(3, 2) + " " + cost(1, 8));
for (long price : new long[]{2, 3, 4}) {
    long loose = 3 * price + 2;
    long strict = price + 8;
    System.out.println(price + " " + (loose - strict));
}
```

**完整程序输出的第 3 至 6 行**

```text
17 13
2 -2
3 0
4 2
```

把错拒一次的代价定为一个单位。变严格能省两次错放，却多付六次错拒。差额等于两倍错放单价减六，单价为三时正好抵消。原函数采用五倍，严格策略因此省四个单位。

先让各业务组分别填出能接受的成本区间，再在同一批样本上重放。区间跨过三时，把两边的错误单列给决策人看，一张总分表会遮住这次翻转。

完整示例 · `java-decision-cost/DecisionCost.java`

<span id="case-java-decision-brier"></span>

## 平均都报五成，哪一个更值得信任？

十张工单分成两组，五张来自新入口，五张来自旧入口。前一组只有一张确实要升级处理，后一组有四张。模型 A 统一报 0.5，模型 B 在两组分别报 0.8 和 0.2。两者平均都报五成，能拿这件事说明预测一样好吗？

```java
for (double p : new double[]{0.5, 0.8, 0.2}) {
    double loss = 0;
    for (int i = 0; i < 5; i++) {
        loss += brier(p, i == 0);
        loss += brier(1 - p, i < 4);
    }
    System.out.printf(Locale.ROOT, "%.1f %.2f%n", p, loss / 10);
}
```

**完整程序输出的第 3 至 5 行**

```text
0.5 0.25
0.8 0.52
0.2 0.16
```

`brier` 给每张单算一笔误差。实际要升级记 1，不用记 0，拿预测概率减去这个数，再平方。第一列是新入口的预测概率，第二列是十张单的平均误差。

看第二行。新入口那四张不用升级的单子，每张算 (0.8 − 0)² = 0.64。旧入口四张要升级的，每张也是 (0.2 − 1)² = 0.64。余下两张各算 0.04。共计 5.2，除以十就是屏幕上的 0.52。把两组的概率交换，平均误差就降到 0.16。

这里故意借用了本批的真实比例构造第三行。上线前我会先冻结概率，再用下周工单重算，并把没有回传结果的数量单列。拿答案调好概率再用同十张单宣布胜利，未免太照顾选手了。

完整示例 · `java-decision-brier/DecisionBrier.java`

<span id="case-java-decision-stratify"></span>

## 每类取前两条，午后的故障就消失了

上午和下午各有四张工单，类别顺序完全一致。设想新版本在午休时上线，下午的所有决定都需要回看。只保存类别计数的周报能告诉你样本跨过了发布时间吗？

```java
var am = List.of("yes","no","yes","no");
var day = new ArrayList<>(am);
day.addAll(am);
System.out.println(sample(day, 2));
System.out.println(sample(am, 2));
for (int start : new int[]{0, 4}) {
    System.out.println(start + " " + sample(day.subList(start, start + 4), 1));
}
```

**完整程序输出的第 3 至 6 行**

```text
[yes, no, yes, no]
[yes, no, yes, no]
0 [yes, no]
4 [yes, no]
```

按输入顺序取满每类配额，前四条已经把座位坐完。前两行一模一样，哪怕删掉整个下午也不会引起报表变化。按半天各取一条每类，总预算仍是四条，两个版本都留下了样本。

若目标是估算错误率，还应在层内随机抽取并保存工单编号、抽样种子和各层总量。这里按时段切开只保证覆盖，仍会偏向每个时段较早到达的单子。

完整示例 · `java-decision-stratify/DecisionStratify.java`

<span id="case-java-decision-shadow"></span>

## 影子版本零分歧，少处理了哪几单

线上处理了三张单，影子版本只返回两张，其中一张甚至找不到对应的线上记录。周报写着“零分歧”。我们补上一列覆盖率，再把人工答案放到双方都答过的那一行。

```java
var live = Map.of("a","send", "b","hold", "c","send");
var shadow = Map.of("a","send", "d","hold");
var common = new TreeSet<>(live.keySet());
common.retainAll(shadow.keySet());
System.out.println(disagree(live, shadow));
System.out.println(common.size() + "/" + live.size());
System.out.println(disagree(Map.of("a","hold"), shadow));
```

**完整程序输出的第 3 至 5 行**

```text
0
1/3
1
```

可比较的只有 a，线上和影子都选择发送，人工却要求暂缓。b 和 c 在影子侧缺失，d 在生产侧没有配对。分歧计数为零同时遮住了两个问题，只有三分之一的数据可比，唯一可比的决定还一起错了。

上线评审我会分列未配对原因、配对后的分歧率和抽审正确率。两边完全没有交集时标为不可比较，并核对请求编号与采集时间范围。

完整示例 · `java-decision-shadow/DecisionShadow.java`

<span id="case-release-lab-decision-threshold-review"></span>

## 给带概率的分类结果留出人工复核区

LangChain4j 1.21.0 公布了实验性的 DecisionModel，可以返回类型化答案与概率。是否把一条客服请求直接路由出去，还取决于你愿意承担哪种误分。 [langchain4j/langchain4j 1.21.0 · 2026-10-02](https://github.com/langchain4j/langchain4j/releases/tag/1.21.0)

### 在复核区的两端各放一个样本

用存好的预测概率就能试。先把有人工答案的工单分成两批，第一批按模型给所选去向的概率分段，数清各段有几张、分错几张，据此挑个门槛。第二批留着验收。

假设挑定的规则是“达到 0.80 就自动分派”。在第二批里摆上 0.79 和 0.80 两张测试单，前一张该进人工队列，后一张刚好放行。把门槛抬高一点，0.80 也要人看了。翻开人工答案，看看这一次多花的复核费有没有拦下一次错分。对整批重复统计，就能填出开头那张账。

专项练习给报警器算了另一笔账。分数达到门槛就响，误报一次花 1，漏报一次花 4。盯住两张卡，0.5 那张其实不用报警，0.4 那张才该响。门槛放在 0.5，前一张响了，后一张没响，两样钱都得付。门槛降到 0.4，两张都响，只花 1。另两张卡在这两轮都判对了。如果第一轮算出 4，查查程序把刚好压线的 0.5 分给了哪边。

## 参考资料

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)
- [Google · Precision & recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
- [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)
- [scikit-learn · Brier score loss](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)

## 读后有感

错放一单按 20 元算，乙省下 20 元，可复核队列里也多了 20 张单。我会先问今天还能审完几张。表格到了下班时间会乖乖关掉，排队的工单可不会。

## 思考

假如一笔退款出错的损失是改错地址的十倍，今天又只来得及多看十张单，你会先挑哪一类？还想知道什么？
