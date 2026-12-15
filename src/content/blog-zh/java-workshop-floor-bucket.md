---
title: "把负数事件时间放入正确的桶"
description: "时间戳往零左边迈一步，该坐进哪个时间桶？重放任务的时间原点可以晚于首条事件，整除时负偏移也要落到左侧桶。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-07-21，本文首次发布于 2026-12-12。

重放任务的时间原点可以晚于首条事件，整除时负偏移也要落到左侧桶。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","0","59"}) {
            System.out.println(Math.floorDiv(Integer.parseInt(s),60));
        }
    }
}
```

## 核对输出

```text
-1
0
0
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [计算带填充 Base64 的字段宽度](/zh/blog/java-workshop-base64-len/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

桶编号确定后，再由编号乘宽度得到左端点。

## 思考

时间零点前一毫秒应放入哪一个桶？如果直接用整数除法，零点两侧的事件会怎样分组？
