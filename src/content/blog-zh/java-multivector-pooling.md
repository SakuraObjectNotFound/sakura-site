---
title: "把两条文档向量平均，为什么搜索第一名换了？"
description: "用两个查询词、三条文档向量手算 MaxSim，再用 Java 复现池化带来的排序翻转。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","Retrieval","MaxSim"]
featured: false
draft: false
---
有两份维修记录。甲的两处文字分别命中了「电池」和「发热」，乙的一处文字对两个词都略有帮助。如果存储紧张，能不能先把甲的两条向量取平均？

[多向量检索中的池化研究](https://huggingface.co/blog/token-pooling)讨论了文档向量压缩对匹配的影响。我们用一组自造坐标单独看「先找最大值」与「先求平均」的顺序。

## 先让每个词自己挑

把查询向量设为 `(1,0)` 和 `(0,1)`。采用点积，向量保持原值。第一个查询词只读第一列，第二个只读第二列。每个词选自己的最大值，最后求和。

| 文档 | 向量 | 第一列最大值 | 第二列最大值 | 总分 |
| --- | --- | ---: | ---: | ---: |
| 甲 | (1,0)、(0,1) | 1 | 1 | 2 |
| 乙 | (0.6,0.6) | 0.6 | 0.6 | 1.2 |

让甲只存一个均值向量，坐标变为 `(0.5,0.5)`。它在两列都只拿到 0.5 分。乙保持 1.2 分，升到第一。

保存为 `PoolRank.java`，用 JDK 17 运行 `java PoolRank.java`。

```java
public class PoolRank {
    static double score(double[][] doc) {
        double sum = 0;
        for (int feature = 0; feature < 2; feature++) {
            double best = Double.NEGATIVE_INFINITY;
            for (double[] token : doc) best = Math.max(best, token[feature]);
            sum += best;
        }
        return sum;
    }
    public static void main(String[] args) {
        double[][] a = {{1,0},{0,1}};
        double[][] b = {{0.6,0.6}};
        double[][] mean = {{(a[0][0]+a[1][0])/2, (a[0][1]+a[1][1])/2}};
        System.out.println(score(a) + " " + score(b));
        System.out.println(score(mean) + " " + score(b));
    }
}
```

## 把反例留在压缩测试里

程序输出 `2.0 1.2` 和 `1.0 1.2`。把乙的两个分量都改成 0.4，再运行。甲仍然会丢分，这次第一名保住了。测试报告适合同时记录分数变化和前几名的文档编号。

练习使用的两个查询向量恰好是坐标轴。普通查询要先计算每个查询词与所有文档向量的点积。若生产系统还会归一化，务必按相同顺序重做实验。例如，先对甲取均值，再分别将甲和乙的单条向量归一化。两者都会变成 `(1/√2, 1/√2)`，在这组查询下同得 √2 分。原先乙领先，换了处理顺序后只能打平。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `PoolRank.java`

## 读后有感

修理单上头写“电池”，下面另起一行写“发热”。两个词我一眼就凑齐了。轮到程序省地方，把两行并成一条均值向量，每个词只给半分。这笔扣分，我该怎么跟认真写了两行字的维修师傅解释？

## 思考

这次不求平均，每列只留较大的数。甲的第一列是 1 和 0，查询向量换成 (−1, 0)。先逐行算点积再取最大值，和先取每列最大值再算点积，各得多少？被扔掉的那个 0 还用得上吗？
