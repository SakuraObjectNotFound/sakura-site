---
title: "环形缓冲区向后移动一格"
description: "从零号座位往后退一步，环形队伍可没有负一号。游标从槽位零向后移动会产生负索引，八槽环需要把它折回尾部。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

资料归档日为 2026-06-10，本文首次发布于 2026-12-12。

游标从槽位零向后移动会产生负索引，八槽环需要把它折回尾部。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"-1","8","-9"}) {
            System.out.println(Math.floorMod(Integer.parseInt(s),8));
        }
    }
}
```

## 核对输出

```text
7
0
7
```

## 资料与延伸阅读
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [归并资源路径中的点段](/zh/blog/java-workshop-path-normal/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

这里的除数是正容量，零容量应该在建立缓冲区时拒绝。

## 思考

从第 0 格往回走 9 步，和往回走 1 步会落在同一格吗？
