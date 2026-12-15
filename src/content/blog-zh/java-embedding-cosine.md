---
title: "手算一个二维余弦检索器"
description: "纸上画两根箭头，今天自己当一回搜索引擎。向量长度不同时，原始点积会偏向大数值。以二维有限小数为教学样本，除以两个范数；零向量没有方向，单列为无分数。"
pubDate: "2026-09-12"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-12，实际撰写并上线于 2026-12-12。

查询沿横轴指向右边，候选向量走了三格横向、四格纵向。这个小直角三角形足够手算一遍余弦，也能让你看清零向量为什么需要单独处理。

## 运行实验

将示例保存为 `EmbeddingCosine.java`，用 JDK 17 执行 `java EmbeddingCosine.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingCosine {
  static OptionalDouble cosine(double x, double y) {
    double norm = Math.hypot(x, y);
    return norm == 0 ? OptionalDouble.empty() : OptionalDouble.of(x / norm);
  }

  public static void main(String[] args) {
    var actual1 = cosine(3, 4);
    if (!Objects.equals(actual1, OptionalDouble.of(0.6)))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cosine(0, 0);
    if (!Objects.equals(actual2, OptionalDouble.empty()))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
OptionalDouble[0.6]
OptionalDouble.empty
```

固定查询向量为 (1,0)。候选 (3,4) 的范数是 5，余弦为 3/5；(0,0) 则没有可除的范数。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

这里的查询方向固定为横轴正向，所以点积退化为第一个坐标。把查询旋转到纵轴，是验证公式方向性的简单办法。

## 思考

什么情况下应把零向量记录为数据缺陷？
