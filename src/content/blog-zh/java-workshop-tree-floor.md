---
title: "在时间线取最近一条已生效配置"
description: "配置排了一长队，先问问谁的生效时间已经到了。版本只在几个离散时刻切换，查询时取不晚于请求时刻的最后一个键。"
pubDate: 2026-01-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-01-17，本文首次发布于 2026-12-12。

版本只在几个离散时刻切换，查询时取不晚于请求时刻的最后一个键。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","3","7"}) {
            System.out.println(new TreeSet<>(List.of(2,3,6)).floor(Integer.parseInt(s)));
        }
    }
}
```

## 核对输出

```text
null
3
6
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [搜索词中的组合重音如何对齐](/zh/blog/java-workshop-nfc/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

最早记录之前的查询会得到空值；这个分支适合承接默认配置。

## 思考

第一条配置生效之前收到请求，返回空值和沿用默认配置会带来什么区别？
