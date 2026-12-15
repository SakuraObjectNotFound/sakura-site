---
title: "把结算金额精确转为分"
description: "一分钱都不能少，半分钱又该怎么办？支付接口收整数分，解析字符串后应让小数精度不匹配在边界处显形。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [同一天数在日历月份里走多远](/zh/blog/java-workshop-period/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

可试 0.001 和超出 int 的金额；两者都应该走显式错误处理。

## 思考

支付接口只收整数分。遇到 1.255 元时，应由哪一层决定舍入还是拒绝？
