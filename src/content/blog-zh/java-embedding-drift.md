---
title: "从向量范数变化发现导入异常"
description: "一批向量忽然集体长高，先翻翻导入记录。基线导入使用了单位向量。升级后若大量范数偏离 1，应检查归一化步骤；把这个指标当线索，同时抽样比较检索质量。"
pubDate: "2026-09-27"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-27，实际撰写并上线于 2026-12-12。

两条箭头朝向相同，一条刚好一单位长，另一条拉长了五倍。如果导入约定是单位向量，方向检查可能照常通过，长度却已经暴露出预处理发生了变化。

## 运行实验

将示例保存为 `EmbeddingDrift.java`，用 JDK 17 执行 `java EmbeddingDrift.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingDrift {
  static boolean nearUnit(double x, double y, double tolerance) {
    return Math.abs(Math.hypot(x, y) - 1.0) <= tolerance;
  }

  public static void main(String[] args) {
    var actual1 = nearUnit(0.6, 0.8, 0.001);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = nearUnit(3, 4, 0.001);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

(0.6,0.8) 的范数为 1，(3,4) 的范数为 5。两者方向相同，这个检查专门观察长度。

## 把坐标对调，长度检查还会通过吗

一次导入改动把两列写反。抽查的每条向量长度都合格，搜索“向东”的固定测试却开始返回北边的地标。用两个坐标轴上的点复原这次变化。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
double[][] landmarks = {{1,0}, {0,1}};
for (double[] v : landmarks) {
    double x = v[0], y = v[1];
    System.out.println(nearUnit(y, x, 0.001) + " " + x + " " + y);
}
System.out.println(nearUnit(0.8, 0.8, 0.001));
```

**新增输出**

```text
true 1.0 0.0
true 0.0 1.0
false
```

交换坐标不会改变平方和。对固定查询 (1, 0)，交换前的点积取原横坐标，交换后取原纵坐标，前两行的最后两列显示名次刚好颠倒。末行故意让长度改变，证明检查本身仍在工作。

给每次导入留几条方向已知的查询和预期首条文档。查询侧与文档侧分开回放，若两侧同步交换坐标，点积仍相同，单做端到端对照可能看不出变化。

## 参考资料

- [阻止同维度不同模型的向量混查](/zh/blog/java-embedding-model-id/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

分别统计正常区间内外的样本数。一个异常向量和整批向量一起偏移，对应的排查范围差别很大。

## 思考

范数都正确时，什么评测还可能发现模型错配？
