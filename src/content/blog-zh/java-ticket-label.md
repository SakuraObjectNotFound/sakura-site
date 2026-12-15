---
title: "给工单分类器设定允许的标签"
description: "工单只有几个抽屉，模型却又起了个新标签。客服看板按标签聚合工单。模型写出 Shipping 和 shipping 会制造两列，未知标签却可能代表新业务。先做大小写归一，再把词表外的值送人工队列。"
pubDate: "2026-06-13"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-13，实际撰写并上线于 2026-12-12。

Shipping 两边多了空格，和模型给出一个全新的队列名，需要两种处理。前者可以规范拼写，后者会改变派单范围，应当留下一个明确的复核去处。

## 运行实验

将示例保存为 `TicketLabel.java`，用 JDK 17 执行 `java TicketLabel.java`。两个样例在本地运行，断言失败时程序会报出实际值。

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

## 检查结果

```text
shipping
review
```

先去掉 Shipping 两端的空格，再按固定语言环境转小写。refund 会走复核分支，即使输入拼写完全正确。

## 新增退款队列，先回放哪些旧工单

分类器准备把退款从人工复核箱里分出来。旧记录里有大小写混用的退款标签、含糊的退货请求和一次空输出。只看旧队列名会把它们全混在一起。用保留的标签试跑新规则。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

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
- 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## 读后有感

试着输入全角字母。是否接受这类别名，应由维护工单词表的人决定；把规范化前的值一起留下，才能解释队列数量为何改变。

## 思考

如果把退款新增为正式队列，历史上的未知标签应该如何复核？
