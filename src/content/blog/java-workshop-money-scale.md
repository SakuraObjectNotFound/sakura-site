---
title: "Converting an invoice amount into exact cents"
description: "Every cent counts. What should happen to half of one? A payment endpoint accepts integer cents. Make incompatible precision visible at the conversion boundary."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "一分钱都不能少，半分钱又该怎么办？支付接口收整数分，解析字符串后应让小数精度不匹配在边界处显形。"
---

Archive date 2026-08-20. First published on 2026-12-12.

A payment endpoint accepts integer cents. Make incompatible precision visible at the conversion boundary.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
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

## Check the output

```text
10
1200
125
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Adding one calendar month to a billing date](/blog/java-workshop-period/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Try 0.001 and an amount outside the integer range. Both deserve explicit error handling.

## A question to consider

A payment API accepts whole cents. Which layer should decide whether to round or reject an amount of 1.255?
