---
title: "用行合计交叉检查模型提取的账单"
description: "总金额和明细分开算，请它们在最后一行碰头。三个字段各自通过类型校验仍可能对不上账。这里限定为不含税费和折扣的分币行项目，逐行加总后与票面合计核对。"
pubDate: "2026-06-30"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-30，实际撰写并上线于 2026-12-12。

发票页面同时印着单价、数量和行合计，相当于留下了一次核对机会。先约好金额单位，把乘出来的数同印出来的数摆在一起，再决定这一行能否自动入账。

## 运行实验

将示例保存为 `LineTotal.java`，用 JDK 17 执行 `java LineTotal.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class LineTotal {
  static boolean balances(List<Integer> lines, long total) {
    return !lines.isEmpty()
        && lines.stream().allMatch(n -> n >= 0)
        && lines.stream().mapToLong(Integer::longValue).sum() == total;
  }

  public static void main(String[] args) {
    var actual1 = balances(List.of(125, 275), 400);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = balances(List.of(125, 275), 399);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

125 与 275 分相加得到 400。第二次只改票面合计一分，因此可以把失败定位到跨字段一致性。

## 参考资料

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

再加一笔折扣并保留原票面合计。这个失败说明算式遗漏了业务项，重新调用模型也不会修好公式。

## 思考

含税金额与未税金额应如何进入同一个复核流程？
