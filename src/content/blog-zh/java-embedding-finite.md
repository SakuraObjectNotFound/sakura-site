---
title: "拦截会污染相似度排序的非有限数"
description: "NaN 一来，排行榜连冠军都不好意思宣布。一个 NaN 就能让后续的点积失去意义。反序列化后立即检查每个坐标，在日志里记录行号和坐标位置，便于追踪生成批次。"
pubDate: "2026-09-07"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-07，实际撰写并上线于 2026-12-12。

一批向量读到一半，某行第二个坐标成了 NaN。把坏行隔离在导入阶段，日志还能指出原始行和下标；等到排序出现奇怪结果，再往回找就要穿过整条管线。

## 运行实验

将示例保存为 `EmbeddingFinite.java`，用 JDK 17 执行 `java EmbeddingFinite.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingFinite {
  static int badCoordinate(double[] v) {
    for (int i = 0; i < v.length; i++) if (!Double.isFinite(v[i])) return i;
    return -1;
  }

  public static void main(String[] args) {
    var actual1 = badCoordinate(new double[] {0, Double.NaN});
    if (!Objects.equals(actual1, 1)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = badCoordinate(new double[] {0, -1});
    if (!Objects.equals(actual2, -1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
1
-1
```

从左到右扫描，遇到 NaN 返回下标 1。正常行返回 -1，调用方可以把首个坏位置记入批次报告。

## 第一个坏坐标会遮住第二个

四行向量里有三行出错，导入日志每行只留第一个异常位置。维护者想知道哪一列最常坏，准备按日志频数排查。把整行扫描的结果放在旁边再决定先查哪列。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double inf = Double.POSITIVE_INFINITY, nan = Double.NaN;
double[][] rows = {{nan,1,inf}, {nan,2,nan}, {0,3,-inf}, {1,2,3}};
int[] first = new int[3], every = new int[3];
for (double[] row : rows) {
    int bad = badCoordinate(row);
    if (bad >= 0) first[bad]++;
    for (int j = 0; j < row.length; j++) {
        if (!Double.isFinite(row[j])) every[j]++;
    }
}
System.out.println(Arrays.toString(first));
System.out.println(Arrays.toString(every));
```

**新增输出**

```text
[2, 0, 1]
[2, 0, 3]
```

首错统计把下标零推到了榜首。完整扫描发现下标二在三条坏行里全部异常，只是前两次都被更靠前的异常抢走记录位置。两份统计分别回答“在哪里停止”和“哪里曾经坏过”。

线上拒绝坏行可以尽早返回，排查时抽出一批隔离样本做完整扫描。对异常集中列保存变换前后的值，沿着列映射、除法和归一化逐步缩小范围。

## 参考资料

- [在导入预计算向量时检查维度](/zh/blog/java-embedding-shape/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

再注入正无穷。把坏坐标替换为零会改变近邻关系，我倾向保留原行编号，回到计算环节排查。

## 思考

如果非有限数总出现在同一个坐标，应回查哪一步？
