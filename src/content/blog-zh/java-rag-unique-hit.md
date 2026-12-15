---
title: "计算一次检索是否命中证据"
description: "检索带回十份材料，里面有一份能作证吗？工单有多份等价手册。只要前 k 条里出现一份就能回答时，用命中标记来评估；保存没命中的问题以便检查索引覆盖率。"
pubDate: "2026-08-03"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-03，实际撰写并上线于 2026-12-12。

证据排在第二位时，取一段和取两段会给同一道题记出不同结果。发布评测数字时写清取了几段，也保留这道题的证据编号，才能把命中还原出来。

## 运行实验

将示例保存为 `RagUniqueHit.java`，用 JDK 17 执行 `java RagUniqueHit.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagUniqueHit {
  static boolean hit(List<String> ranked, Set<String> gold, int k) {
    return ranked.stream().limit(k).anyMatch(gold::contains);
  }

  public static void main(String[] args) {
    var actual1 = hit(List.of("a", "b"), Set.of("b"), 1);
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = hit(List.of("a", "b"), Set.of("b"), 2);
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

同一个 b 在第一名之外、第二名之内。只改 k 就改变命中结果，比较报告必须注明检索深度。

## 命中三次，为什么还缺一份证据

报销问题需要同时查到费用上限 A 和适用部门 B。榜单的前三条都指向 A，第四条才出现 B。把“至少找到一条”和“所需资料齐全”放在同一次循环里计算。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var ranked = List.of("A","A","A","B");
var gold = Set.of("A","B");
for (int k : new int[]{1, 3, 4}) {
    var found = new HashSet<>(ranked.subList(0, k));
    found.retainAll(gold);
    System.out.println(hit(ranked, gold, k) + " " + found.size() + " " + found.equals(gold));
}
```

**新增输出**

```text
true 1 false
true 1 false
true 2 true
```

第一列从头到尾都为真。中间一列只统计不同的必要证据，第三个位置仍然只有一份。直到第四条才有足够资料回答两个条件。若界面最多展示三条，离线评测就该保留这个截断点。

标注时写清证据之间的关系。两篇可互换的操作指南只要找到一篇即可，互相补充的条件则要分组逐项命中。空标注单独列为待审题。

## 参考资料

- [找出正确段落第一次出现的位置](/zh/blog/java-rag-first-rank/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

将同一份正确资料从第一名移到第三名，分别取 k=1 和 k=3。两种结果对应不同的提示预算，因此也该有不同的验收门槛。

## 思考

一题需要两份不同证据时，命中一份算成功吗？
