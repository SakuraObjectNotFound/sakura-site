---
title: "把模型路由结果映射成业务枚举"
description: "模型发明了第四个选项，业务枚举可没收到通知。客服路由只开放账单与物流两条自动队列。把模型结果映射到本地枚举，第三种结果交人工；记录原始值以跟进词表演变。"
pubDate: "2026-11-10"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-10，实际撰写并上线于 2026-12-12。

模型回了一个 D，派单系统需要的是一条业务队列。两边的命名可以各自演进，前提是有人把 D 的含义写进映射表，也写清收到陌生值时把工单送到哪里。

## 运行实验

将示例保存为 `DecisionEnum.java`，用 JDK 17 执行 `java DecisionEnum.java`。两个样例在本地运行，断言失败时程序会报出实际值。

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

## 检查结果

```text
DELIVERY
REVIEW
```

模型返回 D 会落到物流枚举。一个不在约定内的字符串进入人工队列，业务枚举不需要依赖供应商内部命名。

## 参考资料

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

替换模型版本后比较未知标签的占比。哪怕路由没有抛异常，这个数字的突增也可能意味着契约发生了变化。

## 思考

怎样区分新增业务类别与模型拼写错误？
