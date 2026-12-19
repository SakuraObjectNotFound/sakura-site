---
title: "保留抽取结果中的“不确定”"
description: "表单问“是否同意续订”，邮件可能根本没有提到续订。把未表态作为第三种状态保存，让自动续订流程只消费明确的同意。"
pubDate: "2026-06-29"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Structured Output"]
firstPublished: 2026-12-12
---

客户明确说“不要续订”，和邮件里根本没谈续订，会触发不同的后续动作。给提取结果留出第三种状态，客服就能区分该办理取消，还是先追问一句。

## Java 17 · `java UnknownBoolean.java`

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

**输出**

```text
declined
unknown
```

no 有明确含义，空字段只说明缺少证据。三态输出方便下游把追问和终止订阅分开。

## 参考资料

- [Java 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)
- 版本背景 · 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

把“暂不决定”和“不同意”放进同一个测试表。统计报表若合并这两类，业务人员就无法判断应该追问谁。

## 思考

哪些操作必须以明确同意为前提？
