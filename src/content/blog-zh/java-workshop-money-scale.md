---
title: "把结算金额精确转为分"
description: "一分钱都不能少，半分钱又该怎么办？支付接口收整数分，解析字符串后应让小数精度不匹配在边界处显形。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-08-20，本文首次发布于 2026-12-12。

支付接口收整数分，解析字符串后应让小数精度不匹配在边界处显形。

## 把三个输入交给 Java 17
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
- [同一天数在日历月份里走多远](/zh/blog/java-workshop-period/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

可试 0.001 和超出 int 的金额；两者都应该走显式错误处理。

## 思考

支付接口只收整数分。遇到 1.255 元时，应由哪一层决定舍入还是拒绝？
