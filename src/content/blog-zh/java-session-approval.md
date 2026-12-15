---
title: "让工具确认绑定到具体参数"
description: "你点头买一杯，工具可不能端来一箱。用户确认的是某一张订单的一次退款金额。执行前重新对照保存的订单与金额；身份、失效时间与防重放需要由外围服务另行校验。"
pubDate: "2026-10-24"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-24，实际撰写并上线于 2026-12-12。

用户在确认框里看见的是这张订单、这个金额。若上游后来把金额改大，即使订单号没变，原来的同意也不该替新金额作主。把它们一起写进待确认的数据。

## 运行实验

将示例保存为 `SessionApproval.java`，用 JDK 17 执行 `java SessionApproval.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionApproval {
  static boolean matches(String order, int cents) {
    record Refund(String order, int cents) {}
    return new Refund("O17", 500).equals(new Refund(order, cents));
  }

  public static void main(String[] args) {
    var actual1 = matches("O17", 500);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = matches("O17", 5000);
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

金额以分为单位参与相等判断，订单编号相同也不能覆盖十倍金额的差异。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

批准后再修改金额。确认记录必须随参数变化而失效，因此按钮文案和实际执行参数应该从同一份提案生成。

## 思考

确认记录应在多长时间后失效？
