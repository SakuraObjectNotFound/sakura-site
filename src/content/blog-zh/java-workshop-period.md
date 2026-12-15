---
title: "同一天数在日历月份里走多远"
description: "同样走这么多天，二月和三月给出的答案一样吗？续费在每个自然月执行，月末生成的日期要同时覆盖闰年和普通年份。"
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-08-11，本文首次发布于 2026-12-12。

续费在每个自然月执行，月末生成的日期要同时覆盖闰年和普通年份。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.time.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2024-01-31","2025-01-31","2025-03-31"}) {
            System.out.println(LocalDate.parse(s).plusMonths(1));
        }
    }
}
```

## 核对输出

```text
2024-02-29
2025-02-28
2025-04-30
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把负数事件时间放入正确的桶](/zh/blog/java-workshop-floor-bucket/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

月底对齐会丢失原始日号，连续续费应保存合同里的锚点。

## 思考

从一月末先加一个月再加一个月，与一次加两个月，三月底会落在同一天吗？
