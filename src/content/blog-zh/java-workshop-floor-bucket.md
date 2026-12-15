---
title: "把负数事件时间放入正确的桶"
description: "时间戳往零左边迈一步，该坐进哪个时间桶？重放任务的时间原点可以晚于首条事件，整除时负偏移也要落到左侧桶。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## 第一班车在第十五秒发出

按整分钟聚合时，零点恰好是分界线。把采样器换成每分钟第 15 秒启动，分界线也要一起移动。我用 14 和 15 这两个邻居检查实现。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (long t : new long[]{-46, -45, 14, 15, 74, 75}) {
    long relative = t - 15;
    long id = Math.floorDiv(relative, 60);
    long start = id * 60 + 15;
    System.out.println(t + " " + start + " " + (t - start));
}
```

**新增输出**

```text
-46 -105 59
-45 -45 0
14 -45 59
15 15 0
74 15 59
75 75 0
```

每行依次给出事件时刻、桶起点和桶内偏移。14 秒仍属于从负 45 秒开始的桶。先减原点再取下整，最后把原点加回来，就能让每一行都满足起点不晚于事件、偏移小于 60。

测试滚动窗口时我会让相邻两桶各取左闭右开区间，再检查 75 只出现一次。极端时间戳另测减法溢出，分桶函数救不了已经绕回去的输入。

## 资料与延伸阅读

- [Java SE 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [环形缓冲区向后移动一格](/zh/blog/java-workshop-floor-slot/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [计算带填充 Base64 的字段宽度](/zh/blog/java-workshop-base64-len/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

桶编号确定后，再由编号乘宽度得到左端点。

## 思考

时间零点前一毫秒应放入哪一个桶？如果直接用整数除法，零点两侧的事件会怎样分组？
