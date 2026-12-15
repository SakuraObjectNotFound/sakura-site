---
title: "为结构化输出的修复设置停止条件"
description: "修 JSON 修到天亮之前，先规定第几次该收工。第一次校验失败后给模型一次修复机会。若错误签名原样回来，应交人工；记录路径和错误类型能让日志反映是否真的取得进展。"
pubDate: "2026-06-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Structured Output"]
---

> 系列编排日期为 2026-06-28，实际撰写并上线于 2026-12-12。

模型把金额写成了一串文字。校验器已经指出字段和错误类型，第二次收到同样的结果，该由谁接手？把两次错误放在一起比较，能给自动修复划出一个清楚的终点。

## 运行实验

将示例保存为 `BoundedRepair.java`，用 JDK 17 执行 `java BoundedRepair.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class BoundedRepair {
  static String next(int repairs, String before, String after) {
    if (after.isEmpty()) return "accept";
    return repairs < 1 && !after.equals(before) ? "repair" : "review";
  }

  public static void main(String[] args) {
    var actual1 = next(0, "", "amount:type");
    if (!Objects.equals(actual1, "repair")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = next(1, "amount:type", "amount:type");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
repair
review
```

首次 amount 类型错误可以请求修复；同一错误耗尽机会后转人工。空错误签名表示当前检查已通过。

## 参考资料

- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

给校验器连续送来两个不同字段的错误。错误变化只能说明修复有进展，预算耗尽后仍然应结束本轮。

## 思考

哪些错误值得再调用一次模型，哪些应立即转人工？
