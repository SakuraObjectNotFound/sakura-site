---
title: "把变长请求的填充量算成词元"
description: "整批请求向最长那条看齐，空座也要算钱。同一批有 3 条序列，最长的长 40。输入是批内真实词元总数，差额就是这次补齐的槽位。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-05-16，本文首次发布于 2026-12-12。

同一批有 3 条序列，最长的长 40。输入是批内真实词元总数，差额就是这次补齐的槽位。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"120","90","42"}) {
            System.out.println(3*40-Integer.parseInt(s));
        }
    }
}
```

## 核对输出

```text
0
30
78
```

## 同样拆成两批，填充量能差多少

四条请求分别长 2、3、39、40 个词元。服务一次只能放两条，同批都要补到较长那条的长度。把最长和最短的分开以后，还有必要关心另外两条坐哪桌吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (int[] order : new int[][]{{2,3,39,40}, {2,39,3,40}}) {
    int slots = 0;
    for (int j = 0; j < order.length; j += 2) {
        slots += 2 * Math.max(order[j], order[j + 1]);
    }
    System.out.println(slots + " " + (slots - 84));
}
```

**新增输出**

```text
86 2
158 74
```

有效长度之和一直是 84。第一种排法两批分别开 6 和 80 个位置，只浪费 2 个。第二种排法两个批次都被长请求撑大，浪费了 74 个。即便极值已经分开，两个批次的最大值之和仍可相差很远。

在线服务还要给分桶设最长等待时间。拿相同的到达记录回放两种排法，分别画出填充占比和最慢一成请求的排队时间，别让省下的空位全花在等人上。

## 资料与延伸阅读

- [梯度累积怎样换算有效批量](/zh/blog/java-ai-workshop-microbatch/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [核对损失函数忽略了多少标签](/zh/blog/java-ai-workshop-mask-ignore/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

分桶前后应比较总补齐量，也要记录等待同长度请求的时间。

## 思考

保持请求总数不变，把最长和最短的序列拆到两个批次。需要补的词元数一定会减少吗？
