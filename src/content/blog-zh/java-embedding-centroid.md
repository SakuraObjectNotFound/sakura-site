---
title: "用质心表示一组示例查询"
description: "先在同一模型空间中收集同类查询，再对每个坐标取均值。二维例子计算第一个坐标；若类别包含两种互斥意图，中心点可能落在两者之间。"
pubDate: "2026-09-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-29，实际撰写并上线于 2026-12-12。

## 背景与做法

在向量检索流水线中，导入侧的错误往往要到查询时才暴露。下面将一项验收条件放到 Java 侧，使用很小的数据把原因定位到具体输入。

## 运行实验

将示例保存为 `EmbeddingCentroid.java`，用 JDK 17 执行 `java EmbeddingCentroid.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingCentroid {
  static double centre(List<Double> xs) {
    return xs.stream().mapToDouble(Double::doubleValue).average().orElseThrow();
  }

  public static void main(String[] args) {
    var actual1 = centre(List.of(0.0, 2.0, 4.0));
    if (!Objects.equals(actual1, 2.0)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = centre(List.of(-1.0, 1.0));
    if (!Objects.equals(actual2, 0.0)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
2.0
0.0
```

三个横坐标相加再除三得到 2。相反数的均值落在零点，说明质心可能远离每个原样本。

## 参考资料

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

用两个方向相反的向量计算质心。结果接近零时，单一代表向量可能已经丢失了这个类别的结构。

## 思考

多峰类别需要几个代表向量？
