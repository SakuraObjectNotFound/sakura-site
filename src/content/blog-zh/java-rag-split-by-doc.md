---
title: "按文档分组划分检索评测集"
description: "同一份文档的兄弟切片，别让它们分坐考场内外。同一手册的相邻切片落在训练和测试两边会使结果虚高。用稳定的文档族标识选分组，让重新切片也不会改变归属。"
pubDate: "2026-08-28"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-28，实际撰写并上线于 2026-12-12。

一份手册被切成十段，若九段进训练、一段进测试，模型很容易碰到见过的措辞。先给整份文档分组，再让它的切片跟着走，评测双方的边界才清楚。

## 运行实验

将示例保存为 `RagSplitByDoc.java`，用 JDK 17 执行 `java RagSplitByDoc.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagSplitByDoc {
  static int fold(String family, int count) {
    return Math.floorMod(family.hashCode(), count);
  }

  public static void main(String[] args) {
    var actual1 = fold("A", 5);
    if (!Objects.equals(actual1, 0)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fold("B", 5);
    if (!Objects.equals(actual2, 1)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
0
1
```

同一字符串的 Java 哈希值固定，再取非负余数。折数改变会重新分组，因此实验记录还需要保存折数。

## 一份手册的翻译件，抽签时算几份

同一份退货手册有中文、英文和改版前的旧稿。每篇又派生了十道题。把文件名传给分组函数，看起来每个文件都很稳定，可是测试集里可能有训练集原题的翻译。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var files = List.of("guide-a","guide-b","guide-c");
var byFile = new TreeSet<Integer>();
var byFamily = new TreeSet<Integer>();
for (String file : files) {
    byFile.add(fold(file, 5));
    byFamily.add(fold("returns", 5));
}
System.out.println(byFile.size());
System.out.println(byFamily.size());
```

**新增输出**

```text
3
1
```

三个相邻文件名分到了三组，统一使用手册族标识后只占一组。哈希函数保证相同键得到相同结果，翻译和修订之间的关系必须由数据清单提供。把题号拼进键里会再次打散同源问题。

若目标恰好是评测从中文迁移到英文的效果，可以另设跨语言测试。把同源迁移和全新手册的泛化能力分开报告，别让一种成绩替另一种作答。

## 参考资料

- [用词集合快速筛查重复问题](/zh/blog/java-rag-token-overlap/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

给同一文档追加第二个切片，验证它仍属于同一个折。文档族的改名和合并要留映射，否则下次切分会漂移。

## 思考

跨语言翻译件应不应该共享一个文档族？
