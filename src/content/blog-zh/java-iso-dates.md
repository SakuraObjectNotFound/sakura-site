---
title: "复核模型从预约邮件提取的日期"
description: "邮件里有三个日期，日历该圈哪一个？正则能检查外形，日历才能检查闰年。约定接口只接收 ISO 日期，把无效文本留在原始工单中，避免替用户猜一个新日期。"
pubDate: "2026-06-18"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-18，实际撰写并上线于 2026-12-12。

预约邮件上的日期要交给日历。字符串长得像年、月、日，还得能落到日历上真实存在的一天。把越过月末的输入与一条有效日期放在同一个测试里。

## 运行实验

将示例保存为 `IsoDates.java`，用 JDK 17 执行 `java IsoDates.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.time.*;
import java.util.*;

public class IsoDates {
  static boolean date(String s) {
    try {
      LocalDate.parse(s);
      return true;
    } catch (DateTimeException e) {
      return false;
    }
  }

  public static void main(String[] args) {
    var actual1 = date("2024-02-29");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = date("2026-02-29");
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

解析器同时验证年月日。第一次解析成功；第二次在创建日期对象前就发现二月天数不足。

## 参考资料

- 2026-06-12 · [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)

## 读后有感

把一个没有年份的“下周三”放进样本。接收这类输入需要参考日期和时区；这两个上下文也值得写进提取记录。

## 思考

地区设置不同时，谁有权解释 03/04 的月份？
