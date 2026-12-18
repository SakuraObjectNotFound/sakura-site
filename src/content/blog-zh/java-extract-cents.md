---
draft: true
title: "把模型提取的金额精确换算成分"
description: "一分钱在模型眼里很小，账本却寸步不让。发票的下游字段只收整数分。用十进制字符串构造金额，再要求精确整数；第三位小数留给复核。示例只处理非负单币种金额。"
pubDate: "2026-06-15"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-15，实际撰写并上线于 2026-12-12。

发票上的 19.90 要落库为 1990 分。再来一张写着 0.005 的票，照常四舍五入就等于替业务选了规则。在转换边界识别半分，让调用方决定怎样处理。

## 运行实验

将示例保存为 `ExtractCents.java`，用 JDK 17 执行 `java ExtractCents.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.math.BigDecimal;
import java.util.*;

public class ExtractCents {
  static String cents(String s) {
    try {
      var n = new BigDecimal(s);
      return n.signum() < 0 ? "review" : n.movePointRight(2).toBigIntegerExact().toString();
    } catch (IllegalArgumentException | ArithmeticException e) {
      return "review";
    }
  }

  public static void main(String[] args) {
    var actual1 = cents("19.90");
    if (!Objects.equals(actual1, "1990")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cents("0.005");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
1990
review
```

19.90 移动两位小数得到整数 1990。0.005 移位后仍有半分，因此精确整数转换失败。

## 参考资料

- 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## 读后有感

把 0.10 和 0.100 各跑一次。两者都能精确兑换成十分币，这提醒我，校验“数值可表示”和校验“文本最多两位小数”是两个需求。

## 思考

遇到日元或三位小数币种时，金额契约应该怎样表达？
