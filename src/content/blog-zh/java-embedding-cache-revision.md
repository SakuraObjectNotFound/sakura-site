---
title: "在文本改版后失效向量缓存"
description: "文字改版了，缓存里的向量还活在昨天。同一文档 ID 经常发生修订。缓存命中必须同时满足文本修订号和模型修订号，否则检索到的邻居可能仍对应旧内容。"
pubDate: "2026-09-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Embeddings"]
---

> 系列编排日期为 2026-09-28，实际撰写并上线于 2026-12-12。

编辑刚改过退换货说明，页面上已经是新文字，检索却还把旧意思带回来。沿文档 ID 查缓存时，再核对两件事：当时送去编码的是哪版文字，用的是哪版模型。

## 运行实验

将示例保存为 `EmbeddingCacheRevision.java`，用 JDK 17 执行 `java EmbeddingCacheRevision.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class EmbeddingCacheRevision {
  static boolean reusable(long textRev, String model, long cachedRev, String cachedModel) {
    return textRev == cachedRev && model.equals(cachedModel);
  }

  public static void main(String[] args) {
    var actual1 = reusable(2, "v1", 1, "v1");
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reusable(2, "v1", 2, "v1");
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

第一例只变更文本修订号就造成未命中。第二例的两项版本都对齐，才可以省掉重算。

## 参考资料

- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

同一个字符串进入两个不同预处理器会产生不同向量。把预处理版本纳入模型修订号，是让缓存可解释的一种方式。

## 思考

只改空白字符是否应该让缓存失效？
