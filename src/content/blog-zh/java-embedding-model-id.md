---
title: "阻止同维度不同模型的向量混查"
description: "两把尺子刻度一样多，量的东西可未必相同。两个模型都输出三维向量，也可能使用完全不同的空间。在索引清单里存储版本化模型标识与维度，查询时同时比对。"
pubDate: "2026-09-26"
updatedDate: 2026-12-15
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

## 模型名沿用旧值，向量还在同一套坐标里吗

目录检索重新训练了一次，展示名仍叫 `catalog-v2`，维度也保持三维。旧文档还没重建，查询服务却已经切换。给名字和维度都合格的请求再核对两个字段。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
record Space(String build, String prep) {}
var stored = new Space("r17", "clean2");
for (Space query : List.of(stored, new Space("r18","clean2"),
                           new Space("r17","clean3"))) {
    boolean basic = compatible("catalog-v2", 3);
    System.out.println(basic + " " + (basic && stored.equals(query)));
}
```

**新增输出**

```text
true true
true false
true false
```

第一列三次都放行。第二列要求同一个训练产物和文本处理版本，分别挡住了新权重与新清理规则。这里采用保守的相等判断，兼容性若需要放宽，应由成对检索结果提供依据。

将不可变版本写进索引清单。若查询和文档各有独立编码器，记录经过验证的配对编号。切换和回退都按配对执行，避免半套更新。

## 参考资料

- [从向量范数变化发现导入异常](/zh/blog/java-embedding-drift/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

试着只改 tokenizer 配置而保留模型名字。要让兼容性判断有用，版本标识还必须反映预处理配置。

## 思考

重新训练后名称不变，需要发布怎样的模型标识？
