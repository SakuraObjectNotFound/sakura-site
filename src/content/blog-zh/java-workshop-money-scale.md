---
title: "Java 金额换算，从模型提取的发票到整数分结算"
description: "用两段 Java 17 程序区分半分、负数和整数越界，检查发票字段进入支付接口时丢失了什么。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

<a id="case-java-extract-cents"></a>

## 发票上的半分钱由谁处理

发票上的 19.90 要落库为 1990 分。再来一张写着 0.005 的票，照常四舍五入就等于替业务选了规则。在转换边界识别半分，让调用方决定怎样处理。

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

```text
1990
review
```

19.90 移动两位小数得到整数 1990。0.005 移位后仍有半分，因此精确整数转换失败。

这里假定金额字段已经过格式和长度校验。`BigDecimal` 也接受指数写法，`null` 还会触发空指针异常。发票示例把负数交给人工复核，冲正接口需要另订规则。下面把已经确认的金额写入 32 位整数列，还得多过一道范围检查。

## 结算列能装下多少分
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0.10","12.00","1.25"}) {
            System.out.println(new BigDecimal(s).movePointRight(2).intValueExact());
        }
    }
}
```

## 核对输出

```text
10
1200
125
```

## 小数位合格了，接口还是拒收

接口只接收整数分。测试表里我特意放入一个刚好占满 32 位正数范围的金额，再加一分。这样同一个异常就能拆成可操作的两类退单理由。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"1.250", "1.255", "21474836.47", "21474836.48"}) {
    var cents = new BigDecimal(s).movePointRight(2);
    if (cents.stripTrailingZeros().scale() > 0) {
        System.out.println("fractional cent");
        continue;
    }
    try { System.out.println(cents.intValueExact()); }
    catch (ArithmeticException e) { System.out.println("outside int"); }
}
```

**新增输出**

```text
125
fractional cent
2147483647
outside int
```

1.250 多出来的小数位只装了一个零。1.255 放大后是 125.5，已经涉及半分钱的处理约定。末行没有半分钱的问题，扩大字段宽度才能容纳它。简单改成整数截断会同时掩盖这两类错误。

接口测试里我会一起放入负数冲正记录，检查符号和单位是否保留。若上游已经传分，接收端再乘一次一百，往往能一路顺利通过整数检查。

## 资料与延伸阅读

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [核对银行家舍入的中点](/zh/blog/java-workshop-round-even/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

看见 1990 分，我还想回去看一眼原票。若模型把原票上的“1990 分”抄成“1990 元”，两个程序都能算出漂亮的整数。保留金额旁边那个单位，复核人才找得回这笔差错。

## 思考

支付接口只收整数分。遇到 1.255 元时，应由哪一层决定舍入还是拒绝？
