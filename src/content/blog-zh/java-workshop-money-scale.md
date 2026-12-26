---
title: "Java 金额换算，从模型提取的发票到整数分结算"
description: "用两段 Java 17 程序区分半分、负数和整数越界，检查发票字段进入支付接口时丢失了什么。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

<a id="case-java-extract-cents"></a>

## 发票上的半分钱由谁处理

发票上的 19.90 元要落库为 1990 分。再来一张写着 0.005 元的票，照常四舍五入就等于替业务选了规则。在转换边界识别半分，让调用方决定怎样处理。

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

把下段加到上一节 `Demo` 的 `main` 方法结束之前，再运行同一个文件。下面只列新增的四行。另可[下载 Java 实验合集（ZIP）](/downloads/sakura-java-labs-20261215.zip)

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

**完整程序输出的第 4 至 7 行**

```text
125
fractional cent
2147483647
outside int
```

前两行看小数位。`1.250` 元乘 100 得 125.0 分，去掉末尾的零就能写进整数列。`1.255` 元变成 125.5 分，仍有半分要处理，所以程序先印出 `fractional cent`，跳过这一次整数转换。

后两行看范围。`21474836.47` 元正好是 2,147,483,647 分，到了有符号 32 位整数的上限。再添一分，2,147,483,648 依旧是整数，`intValueExact()` 却装不下，屏幕上得到 `outside int`。这张票要解决的是列宽。直接截断，前后两种错都会被藏起来。

接口测试里我会一起放入负数冲正记录，检查符号和单位是否保留。若上游已经传分，接收端再乘一次一百，往往能一路顺利通过整数检查。

## 资料与延伸阅读

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [核对银行家舍入的中点](/zh/blog/java-decimal-billing/#case-java-workshop-round-even)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

19.90 元换成 1990 分，我敢让程序自己办。多出来那半分归谁，写个四舍五入倒只要一行，偏偏这一行我不想替别人签字。

## 思考

原票写着 0.005 元，结算列只能存整数分，半分怎么处理还没商量好。等规则定了还得重算，今天先留好哪些原始信息？
