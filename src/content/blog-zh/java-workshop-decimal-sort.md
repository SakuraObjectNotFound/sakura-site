---
title: "用十进制数比较金额阈值"
description: "金额离门槛差一丝，浮点数别急着替它签字。运费满额判断只关心金额顺序，对账键可能保留精度。"
pubDate: 2026-11-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [UTF-8 消息按字节限长](/zh/blog/java-workshop-utf8-bytes/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

金额等价与表示等价是两种检查，阈值判断要把二者区分开。

## 思考

两条价格分别写作 2.0 和 2.00。若按数值排序后再按对象相等性去重，会留下几条？
