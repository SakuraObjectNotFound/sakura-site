---
title: "用十进制数比较金额阈值"
description: "金额离门槛差一丝，浮点数别急着替它签字。运费满额判断只关心金额顺序，对账键可能保留精度。"
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-11-05，本文首次发布于 2026-12-12。

运费满额判断只关心金额顺序，对账键可能保留精度。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"9.99","10.00","10.01"}) {
            System.out.println(Integer.signum(new BigDecimal(s).compareTo(BigDecimal.TEN)));
        }
    }
}
```

## 核对输出

```text
-1
0
1
```

## 一条折扣线能不能兼任去重规则

我把 10 元及以上的商品放进折扣区。两条价格一个保留一位小数，一个保留两位。先猜一猜，按自然顺序排好再去重，结果会和有序集合一样吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var prices = java.util.List.of(new BigDecimal("10.0"),
    new BigDecimal("10.00"), new BigDecimal("9.999"));
System.out.println(prices.stream().sorted().distinct().count());
System.out.println(new java.util.TreeSet<>(prices).size());
for (var p : prices) {
    var shown = p.setScale(2, RoundingMode.HALF_UP);
    System.out.println(shown + " " + (p.compareTo(BigDecimal.TEN) >= 0));
}
```

**新增输出**

```text
3
2
10.00 true
10.00 true
10.00 false
```

流去重检查对象相等性，排序集合用比较结果决定是否已有这个值。还有个更难解释的现象，三张价签印出来一模一样，第三件却没参加活动。比较使用原价，展示先做了舍入。

我会把 9.999 写进验收单，要求产品明确优惠按原价还是结算价判断。选择后者时把判断对象换成 `shown`，第三行会翻转。两套口径都能跑，混着用才难对账。

## 资料与延伸阅读

- [Java SE 17 · BigDecimal](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html)
- [金额作为 Map 键时的尾零](/zh/blog/java-workshop-money-key/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [UTF-8 消息按字节限长](/zh/blog/java-workshop-utf8-bytes/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

金额等价与表示等价是两种检查，阈值判断要把二者区分开。

## 思考

两条价格分别写作 2.0 和 2.00。若按数值排序后再按对象相等性去重，会留下几条？
