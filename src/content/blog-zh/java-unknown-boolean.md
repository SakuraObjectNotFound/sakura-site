---
title: "保留抽取结果中的“不确定”"
description: "表单问“是否同意续订”，邮件可能根本没有提到续订。把未表态作为第三种状态保存，让自动续订流程只消费明确的同意。"
pubDate: "2026-06-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-29，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 2.0 支持模型输出到结构化类型的转换。下面从字段已被提取的位置开始，为入库前的业务规则写一个可重复的测试。

## 运行实验

将示例保存为 `UnknownBoolean.java`，用 JDK 17 执行 `java UnknownBoolean.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class UnknownBoolean {
  static String consent(String s) {
    return switch (s.strip().toLowerCase(Locale.ROOT)) {
      case "yes" -> "granted";
      case "no" -> "declined";
      default -> "unknown";
    };
  }

  public static void main(String[] args) {
    var actual1 = consent("no");
    if (!Objects.equals(actual1, "declined")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = consent("");
    if (!Objects.equals(actual2, "unknown")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
declined
unknown
```

no 有明确含义，空字段只说明缺少证据。三态输出方便下游把追问和终止订阅分开。

## 参考资料

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

把“暂不决定”和“不同意”放进同一个测试表。统计报表若合并这两类，业务人员就无法判断应该追问谁。

## 思考

哪些操作必须以明确同意为前提？
