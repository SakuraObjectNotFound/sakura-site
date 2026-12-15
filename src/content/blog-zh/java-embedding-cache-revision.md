---
title: "在文本改版后失效向量缓存"
description: "文字改版了，缓存里的向量还活在昨天。同一文档 ID 经常发生修订。缓存命中必须同时满足文本修订号和模型修订号，否则检索到的邻居可能仍对应旧内容。"
pubDate: "2026-09-28"
updatedDate: 2026-12-15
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

## 一次空格清理，该让哪些缓存退休

编辑只删掉了标题首尾的空格，发布系统把修订号从 7 升到 8。向量服务在送入模型之前一直会做 `strip()`。比较原稿、实际输入和缓存判定，找出这次重算的缘由。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
String oldText = "  Spring guide  ", newText = "Spring guide";
System.out.println(oldText.equals(newText));
System.out.println(oldText.strip().equals(newText.strip()));
System.out.println(reusable(8, "v1", 7, "v1"));
System.out.println(reusable(7, "v1/trim2", 7, "v1/trim1"));
```

**新增输出**

```text
false
true
false
false
```

原始文本变化了，真正送入模型的字串却相同。按发布修订号失效会多算一次，换来的是简单可查的行为。最后一行模拟清理规则升级，即使文章没动，组合标识的改变也能让旧缓存退出。

若重算成本高，可在同一权限范围内用实际输入摘要和处理流水线版本定位向量，仍单独记录文章修订号。对缩进有意义的代码块，先验证清理规则不会改变内容。

## 参考资料

- [阻止同维度不同模型的向量混查](/zh/blog/java-embedding-model-id/)
- 2026-09-25 · [Spring AI 2.1.0-M1 · Release notes](https://spring.io/blog/2026/09/25/spring-ai-2-1-0-M1-available-now/)

## 读后有感

同一个字符串进入两个不同预处理器会产生不同向量。把预处理版本纳入模型修订号，是让缓存可解释的一种方式。

## 思考

只改空白字符是否应该让缓存失效？
