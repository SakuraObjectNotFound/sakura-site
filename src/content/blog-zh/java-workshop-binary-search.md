---
title: "从二分查找的负值还原插入点"
description: "二分查找回了个负数，里面竟然藏着插队指南。有序索引查不到键时仍需要插入位置，负返回值中已经编码了这个位置。"
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 重复时间戳会让分页跳过谁

我把游标停在时间戳 5。下一页若从“命中位置加一”开始，剩下的两个 5 到底算上一页还是下一页？先写一个求左边界的循环，再跟库函数的结果放在一起看。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
int[] a = {2, 5, 5, 5, 8};
for (int key : new int[]{4, 5, 9}) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int m = lo + (hi - lo) / 2;
        if (a[m] < key) lo = m + 1;
        else hi = m;
    }
    System.out.println(key + " " + java.util.Arrays.binarySearch(a,key) + " " + lo);
}
```

**新增输出**

```text
4 -2 1
5 2 1
9 -6 5
```

第二行的 2 是这次运行碰到的相等元素。只要命中，库函数便完成了任务。我的循环则一直保留这样的条件：左侧被排除的值都小于目标，右侧被排除的值都大于等于目标。两端相遇时自然停在第一个 5。

把小于换成小于等于，边界就移到 4。两边界相减能数出三个重复值。分页如果允许同一秒跨页，我还会用记录编号破除并列，游标同时保存两列。

## 资料与延伸阅读

- [Java SE 17 · Arrays](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [在时间线取最近一条已生效配置](/zh/blog/java-workshop-tree-floor/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [区分总分钟与时钟里的分钟位](/zh/blog/java-workshop-duration-part/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

对于负结果 r，插入下标是 -r-1；已有重复键时要另外定义插入哪一侧。

## 思考

在空数组里查找时，返回值和插入点各是多少？数组里已经有重复键时还能确定最左的位置吗？
