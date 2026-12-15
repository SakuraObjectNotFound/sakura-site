---
title: "按模型结论分层抽取审查样本"
description: "稀有标签不常露面，抽查时得给它留个座。随机抽十张工单可能全是多数类。对已经洗牌的序列按类别限额抽取；如果用这些样本估算整体指标，还要恢复各类的真实权重。"
pubDate: "2026-11-25"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-25，实际撰写并上线于 2026-12-12。

一个队列里大多是账单问题，随手抽十张，很可能一张物流单也见不到。先给每类留审查名额，再从打乱的工单中取样。保留各类原来的数量，后面算总指标时还用得上。

## 运行实验

将示例保存为 `DecisionStratify.java`，用 JDK 17 执行 `java DecisionStratify.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionStratify {
  static List<String> sample(List<String> stream, int perClass) {
    var counts = new HashMap<String, Integer>();
    return stream.stream().filter(k -> counts.merge(k, 1, Integer::sum) <= perClass).toList();
  }

  public static void main(String[] args) {
    var actual1 = sample(List.of("A", "A", "B"), 1);
    if (!Objects.equals(actual1, List.of("A", "B"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = sample(List.of("A", "B"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[A, B]
[]
```

A 第二次出现时已经超过配额，B 的独立配额尚未使用。配额为零时不选取任何样本。

## 每类取前两条，午后的故障就消失了

上午和下午各有四张工单，类别顺序完全一致。设想新版本在午休时上线，下午的所有决定都需要回看。只保存类别计数的周报能告诉你样本跨过了发布时间吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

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

**新增输出**

```text
[yes, no, yes, no]
[yes, no, yes, no]
0 [yes, no]
4 [yes, no]
```

按输入顺序取满每类配额，前四条已经把座位坐完。前两行一模一样，哪怕删掉整个下午也不会引起报表变化。按半天各取一条每类，总预算仍是四条，两个版本都留下了样本。

若目标是估算错误率，还应在层内随机抽取并保存工单编号、抽样种子和各层总量。这里按时段切开只保证覆盖，仍会偏向每个时段较早到达的单子。

## 参考资料

- [衡量自动放行结果的精确率](/zh/blog/java-decision-precision/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

若某一类不足配额，应保留实际抽到的数量。通过复制少数类样本补齐报表会扭曲审计证据。

## 思考

抽样比例不同的两周，结果应该如何比较？
