---
title: "用质心表示一组示例查询"
description: "一群问法想合影，向量中心站在哪儿？先在同一模型空间中收集同类查询，再对每个坐标取均值。二维例子计算第一个坐标；若类别包含两种互斥意图，中心点可能落在两者之间。"
pubDate: "2026-09-29"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-29，实际撰写并上线于 2026-12-12。

把几条示例查询压成一个代表点，可以少保存几组坐标。先把点画在纸上：如果左右两团离得很远，算出来的中心可能落在一处根本没有查询的空白里。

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

## 平均出来的位置，离每个样本都远

把两类常见的客服问法投在一条数轴上，左边两条围着负九，右边两条围着正九。现在来了一个位置为零的新问题。仅凭它靠近平均值，就能放心把它归入这个队列吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var points = List.of(-10.0, -8.0, 8.0, 10.0);
double all = centre(points);
double left = centre(points.subList(0, 2));
double right = centre(points.subList(2, 4));
for (double q : new double[]{0, 9}) {
    double nearest = Math.min(Math.abs(q - left), Math.abs(q - right));
    System.out.println(Math.abs(q - all) + " " + nearest);
}
```

**新增输出**

```text
0.0 9.0
9.0 0.0
```

第一列看全局质心，第二列看离两组质心中较近的距离。位置为零的查询恰好命中全局中心，却离最近的真实样本还有八个单位。位置九的情况反过来，它正好处在右侧两个样本之间。

这里的分组是事先给定的。实际做法可以把被单中心拒绝的真样本画出来，看看是否成团，再用留出的查询比较多中心带来的误收与漏收变化。

## 参考资料

- [手算一个二维余弦检索器](/zh/blog/java-embedding-cosine/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

用两个方向相反的向量计算质心。结果接近零时，单一代表向量可能已经丢失了这个类别的结构。

## 思考

多峰类别需要几个代表向量？
