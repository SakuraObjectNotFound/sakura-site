---
title: "核对银行家舍入的中点"
description: "恰好卡在正中间，银行家舍入把票投给谁？报表四舍六入五成双时，碰到末位 5 要让相邻两格都进测试。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-09-01，本文首次发布于 2026-12-12。

报表四舍六入五成双时，碰到末位 5 要让相邻两格都进测试。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.math.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2.5","3.5","-2.5"}) {
            System.out.println(new BigDecimal(s).setScale(0,RoundingMode.HALF_EVEN).toPlainString());
        }
    }
}
```

## 核对输出

```text
2
4
-2
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把结算金额精确转为分](/zh/blog/java-workshop-money-scale/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

舍入的位置也有影响，逐行舍入之后相加与先求和再舍入可能不同。

## 思考

两笔 2.5 分别舍入再相加，和先求和再舍入，结果相差多少？
