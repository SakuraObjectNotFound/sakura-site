---
title: "为结构化输出的修复设置停止条件"
description: "修 JSON 修到天亮之前，先规定第几次该收工。第一次校验失败后给模型一次修复机会。若错误签名原样回来，应交人工；记录路径和错误类型能让日志反映是否真的取得进展。"
pubDate: "2026-06-28"
updatedDate: 2026-12-15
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

## 两条报错互换位置，算修好了一步吗

校验器先抱怨缺日期，再抱怨缺币种。重跑之后两条报错顺序颠倒。用整串错误做指纹会让一次宝贵的重试机会花在原地踏步上。把错误拆开再比较一次。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
String before = "date,currency", after = "currency,date";
String[] codes = before.split(",");
java.util.Arrays.sort(codes);
System.out.println(next(0, before, after));
System.out.println(next(0, String.join(",", codes), after));
System.out.println(next(1, after, "date"));
System.out.println(next(1, "date", ""));
```

**新增输出**

```text
repair
review
review
accept
```

第二行把两项都按字母顺序比较，识别出问题没有变化。第三行确实少了一项，但次数已经用完。最后一行通过校验，次数上限只约束继续尝试，已经合格的结果照常接收。

实际指纹我会用字段路径和错误码组成有序列表，两侧都排序。缺少必须由用户提供的日期时直接追问，给模型更多次数也不能补齐事实。

## 参考资料

- [用分项量表给回答做可解释的验收](/zh/blog/java-decision-rubric/)
- 2026-06-23 · [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)

## 读后有感

给校验器连续送来两个不同字段的错误。错误变化只能说明修复有进展，预算耗尽后仍然应结束本轮。

## 思考

哪些错误值得再调用一次模型，哪些应立即转人工？
