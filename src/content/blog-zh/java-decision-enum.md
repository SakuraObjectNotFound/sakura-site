---
title: "把模型路由结果映射成业务枚举"
description: "客服路由只开放账单与物流两条自动队列。把模型结果映射到本地枚举，第三种结果交人工；记录原始值以跟进词表演变。"
pubDate: "2026-11-10"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Decision Models"]
firstPublished: 2026-12-12
---

模型回了一个 D，派单系统需要的是一条业务队列。两边的命名可以各自演进，前提是有人把 D 的含义写进映射表，也写清收到陌生值时把工单送到哪里。

## Java 17 · `java DecisionEnum.java`

```java
import java.util.*;

public class DecisionEnum {
  static String route(String answer) {
    enum Queue {
      BILLING,
      DELIVERY,
      REVIEW
    }
    return switch (answer) {
      case "B" -> Queue.BILLING.name();
      case "D" -> Queue.DELIVERY.name();
      default -> Queue.REVIEW.name();
    };
  }

  public static void main(String[] args) {
    var actual1 = route("D");
    if (!Objects.equals(actual1, "DELIVERY")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = route("other");
    if (!Objects.equals(actual2, "REVIEW")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

**输出**

```text
DELIVERY
REVIEW
```

模型返回 D 会落到物流枚举。一个不在约定内的字符串进入人工队列，业务枚举不需要依赖供应商内部命名。

## 把陌生标签留在复核记录里

上线后复核箱突然拥挤。返回值里既有小写字母，也有带空格的合法代码，还有一串看起来像新增业务的 `R`。只数进入复核箱的总量，找不到应该请谁来修。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var unknown = new java.util.TreeMap<String, Integer>();
for (String raw : new String[]{"B", " B ", "d", "R", "R", ""}) {
    String key = raw.strip();
    if (route(key).equals("REVIEW")) {
        unknown.merge(key.isEmpty() ? "(empty)" : key, 1, Integer::sum);
    }
}
System.out.println(unknown);
```

**新增输出**

```text
{(empty)=1, R=2, d=1}
```

约定允许去除首尾空格后，两个账单代码都能通过。小写字母仍按未知处理，保留大小写差异有助于追查输出格式。两次出现的 R 值得回看样本，还得查清它在原始请求中指什么。

只对短小的枚举候选计数，长文本归入异常类型，避免原文进入报表。核对新旧契约后再决定是兼容别名还是增加队列，同时保留默认复核分支。

## 参考资料

- [给工单分类器设定允许的标签](/zh/blog/java-ticket-label/)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- 版本背景 · 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

替换模型版本后比较未知标签的占比。哪怕路由没有抛异常，这个数字的突增也可能意味着契约发生了变化。

## 思考

怎样区分新增业务类别与模型拼写错误？
