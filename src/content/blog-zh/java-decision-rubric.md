---
title: "用分项量表给回答做可解释的验收"
description: "只写一句「扣两分」，下次该改哪儿？事实、完整性与措辞可以分开打分。这个验收规则把事实正确设为硬条件，再检查两项软分；上线前要用人工样本验证规则是否过严。"
pubDate: "2026-11-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-28，实际撰写并上线于 2026-12-12。

一段答复行文顺畅、格式齐整，却把退款日期写错了。如果把三项分数简单相加，日期错误就有可能被措辞上的高分抵消。先把必须过的那一项单独写出来。

## 运行实验

将示例保存为 `DecisionRubric.java`，用 JDK 17 执行 `java DecisionRubric.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionRubric {
  static boolean pass(boolean factual, int complete, int clear) {
    return factual && complete >= 2 && complete <= 3 && clear >= 2 && clear <= 3;
  }

  public static void main(String[] args) {
    var actual1 = pass(false, 3, 3);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = pass(true, 2, 3);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
false
true
```

第一例的事实条件失败，所以两个满分项也不能通过。第二例三个条件均达标。

## 参考资料

- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

把事实正确改成否，其余分项给满分。如果总分仍能通过，就需要重新检查哪些质量条件属于不可补偿项。

## 思考

多名审阅者给出不同分数时怎样校准量表？
