---
title: "从二分查找的负值还原插入点"
description: "二分查找回了个负数，里面竟然藏着插队指南。有序索引查不到键时仍需要插入位置，负返回值中已经编码了这个位置。"
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-10-09，本文首次发布于 2026-12-12。

有序索引查不到键时仍需要插入位置，负返回值中已经编码了这个位置。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","9"}) {
            System.out.println(Arrays.binarySearch(new int[]{2,5,8},Integer.parseInt(s)));
        }
    }
}
```

## 核对输出

```text
-1
-2
-4
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [区分总分钟与时钟里的分钟位](/zh/blog/java-workshop-duration-part/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

对于负结果 r，插入下标是 -r-1；已有重复键时要另外定义插入哪一侧。

## 思考

在空数组里查找时，返回值和插入点各是多少？数组里已经有重复键时还能确定最左的位置吗？
