---
title: "给工单分类器设定允许的标签"
description: "客服看板按标签聚合工单。模型写出 Shipping 和 shipping 会制造两列，未知标签却可能代表新业务。先做大小写归一，再把词表外的值送人工队列。"
pubDate: "2026-06-13"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
firstPublished: 2026-12-12
---

Shipping 两边多了空格，和模型给出一个全新的队列名，需要两种处理。前者可以规范拼写，后者会改变派单范围，应当留下一个明确的复核去处。

## Java 17 · `java TicketLabel.java`

```java
import java.util.*;

public class TicketLabel {
  static String label(String raw) {
    String s = raw.strip().toLowerCase(Locale.ROOT);
    return Set.of("shipping", "billing").contains(s) ? s : "review";
  }

  public static void main(String[] args) {
    var actual1 = label(" Shipping ");
    if (!Objects.equals(actual1, "shipping")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = label("refund");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
shipping
review
```

先去掉 Shipping 两端的空格，再按固定语言环境转小写。refund 会走复核分支，即使输入拼写完全正确。

## 新增退款队列，先回放哪些旧工单

分类器准备把退款从人工复核箱里分出来。旧记录里有大小写混用的退款标签、含糊的退货请求和一次空输出。只看旧队列名会把它们全混在一起。用保留的标签试跑新规则。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
for (String raw : List.of(" Refund ", "refund", "return", "", "billing")) {
    String normalized = raw.strip().toLowerCase(Locale.ROOT);
    String old = label(raw);
    String proposed = normalized.equals("refund") ? "refund" : old;
    if (!old.equals(proposed)) System.out.println("[" + raw + "] " + old + " -> " + proposed);
}
```

**新增输出**

```text
[ Refund ] review -> refund
[refund] review -> refund
```

只有两条记录改变去向，它们在去除首尾空格和统一大小写后都精确命中退款。退货可能要求换货，空输出也没有指向任何业务。若只保存了旧的复核结果，事后就不能还原这两条候选。

先在有权限查看的历史样本上统计变更方向，再人工抽查新队列的误分。已完结的工单保留当时的决定和规则版本，回放结果单列展示。

## 参考资料

- [把模型路由结果映射成业务枚举](/zh/blog/java-decision-enum/)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- 版本背景 · 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## 读后有感

试着输入全角字母。是否接受这类别名，应由维护工单词表的人决定；把规范化前的值一起留下，才能解释队列数量为何改变。

## 思考

如果把退款新增为正式队列，历史上的未知标签应该如何复核？
