---
title: "计算人工复核队列的实际负担"
description: "模型说交给人工，人工想知道今天几点能下班。模型可以通过把所有难题送审来提高通过部分的准确率。把送审数和自动处理数一起报告，并换算成当班人员要接的工单。"
pubDate: "2026-11-22"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-22，实际撰写并上线于 2026-12-12。

把最难的工单全送人工，自动审批的数字会很好看。轮到排班的人，还得知道明天早上有多少单等着开。把同一批结果再按去向数一遍。

## 运行实验

将示例保存为 `DecisionCoverage.java`，用 JDK 17 执行 `java DecisionCoverage.java`。两个样例在本地运行，断言失败时程序会报出实际值。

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
  }
}
```

## 检查结果

```text
2
0
```

每出现一个 review 就增加人工计数。这个数字衡量来件量，不能直接代表耗费的审查分钟数。

## 复核单少了，为什么还要多排一个班

上午有四件复核单，每件看两分钟。下午只有两件，但每件要调出原始凭证，平均九分钟。假设每个时段只安排了十二分钟的人工容量，先估算哪个时段会积压。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
long backlog = 0;
for (int[] shift : new int[][]{{4,2}, {2,9}, {1,3}}) {
    long count = workload(java.util.Collections.nCopies(shift[0], "review"));
    long minutes = count * shift[1];
    backlog = Math.max(0, backlog + minutes - 12);
    System.out.println(count + " " + minutes + " " + backlog);
}
```

**新增输出**

```text
4 8 0
2 18 6
1 3 0
```

三列依次是件数、新增工作分钟和剩余工作分钟。上午闲下来的四分钟无法搬到下午，下午结束还差六分钟。第三班把积压与新来的三分钟一起做完。全天容量 36 分钟大于需求 29 分钟，中途依然有人等。

这是允许工作跨班接续的估算。若一单必须由同一人连续处理，就得保留每单时长和到达时刻，按先后顺序排一次班，再看最老那单等了多久。

## 参考资料

- [按模型结论分层抽取审查样本](/zh/blog/java-decision-stratify/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

把每日工单量翻倍，即使送审率相同，人工工作量也会翻倍。把数量与比例放在一起有助于排班。

## 思考

如何从审查工单数估算人时？
