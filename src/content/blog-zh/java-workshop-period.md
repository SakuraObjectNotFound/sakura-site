---
title: "同一天数在日历月份里走多远"
description: "同样走这么多天，二月和三月给出的答案一样吗？续费在每个自然月执行，月末生成的日期要同时覆盖闰年和普通年份。"
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 每月三十一日的提醒，到了三月去哪了

订阅从一月最后一天开始。二月如期收到提醒，三月却提前两天响了。我把“从上次继续”和“从签约日重算”写成两条并行时间线。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var anchor = LocalDate.of(2024, 1, 31);
var cursor = anchor;
for (int month = 1; month <= 4; month++) {
    cursor = cursor.plusMonths(1);
    System.out.println(cursor + " " + anchor.plusMonths(month));
}
```

**新增输出**

```text
2024-02-29 2024-02-29
2024-03-29 2024-03-31
2024-04-29 2024-04-30
2024-05-29 2024-05-31
```

第一次推进时，二月不存在 31 日，两种算法都落在 29 日。继续从上次日期走，程序手里已经没有当初那个 31。四月和五月的结果说明，这个偏差不会自动愈合。

把起点换成 4 月 30 日还能发现第二层歧义。每月 30 日和每月最后一天在五月会分家。我的任务表保留起始日期、周期序号和月末标记，方便补跑时重建约定。

## 资料与延伸阅读

- [Java SE 17 · Period](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Period.html)
- [纽约换钟日到底有多少小时](/zh/blog/java-workshop-dst-hours/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [把负数事件时间放入正确的桶](/zh/blog/java-workshop-floor-bucket/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

月底对齐会丢失原始日号，连续续费应保存合同里的锚点。

## 思考

从一月末先加一个月再加一个月，与一次加两个月，三月底会落在同一天吗？
