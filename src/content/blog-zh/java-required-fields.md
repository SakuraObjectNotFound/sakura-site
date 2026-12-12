---
title: "区分提取结果中的空字段与完整记录"
description: "导入报销单前逐项列出缺失值。业务人员一次看到需要补的所有字段，修复提示也可以只要求模型重读这些位置。"
pubDate: "2026-06-25"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-25，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 2.0 支持模型输出到结构化类型的转换。下面从字段已被提取的位置开始，为入库前的业务规则写一个可重复的测试。

## 运行实验

将示例保存为 `RequiredFields.java`，用 JDK 17 执行 `java RequiredFields.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RequiredFields {
  static List<String> missing(Map<String, String> row) {
    return List.of("vendor", "amount").stream()
        .filter(k -> row.getOrDefault(k, "").isBlank())
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = missing(Map.of("vendor", "Ada", "amount", "8"));
    if (!Objects.equals(actual1, List.of())) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = missing(Map.of("vendor", " "));
    if (!Objects.equals(actual2, List.of("vendor", "amount")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[]
[vendor, amount]
```

字段顺序由契约列表决定。第二行的商户只含空白，金额键缺失，因此两者都返回给录入人员。

## 参考资料

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

把金额填成字符串零，再运行一次。字段存在与金额有效分别检查，可以避免把合法的零误判成空值。

## 思考

缺失、空白和显式的 null 是否需要三种处理路径？
