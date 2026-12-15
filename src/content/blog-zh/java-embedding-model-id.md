---
title: "阻止同维度不同模型的向量混查"
description: "两把尺子刻度一样多，量的东西可未必相同。两个模型都输出三维向量，也可能使用完全不同的空间。在索引清单里存储版本化模型标识与维度，查询时同时比对。"
pubDate: "2026-09-26"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-26，实际撰写并上线于 2026-12-12。

两个模型都交付三列数字，数据库自然都装得下。做相似度计算前还要知道这三列是由谁编码的。索引说明里的模型修订号，应该和查询向量一起参与检查。

## 运行实验

将示例保存为 `EmbeddingModelId.java`，用 JDK 17 执行 `java EmbeddingModelId.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingModelId {
  static boolean compatible(String model, int width) {
    return "catalog-v2".equals(model) && width == 3;
  }

  public static void main(String[] args) {
    var actual1 = compatible("catalog-v1", 3);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = compatible("catalog-v2", 3);
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
false
true
```

第一例宽度正确但模型修订不符。第二例模型与宽度都匹配，允许进入相似度计算。

## 参考资料

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

试着只改 tokenizer 配置而保留模型名字。要让兼容性判断有用，版本标识还必须反映预处理配置。

## 思考

重新训练后名称不变，需要发布怎样的模型标识？
