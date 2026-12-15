---
title: "用词集合快速筛查重复问题"
description: "两个问题像双胞胎，先把用词摊开比一比。评测集中近似问题会让某类需求获得过高权重。先用两个已分词集合的交并比提出疑似对，再让人判断同义和否定词。"
pubDate: "2026-08-14"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-14，实际撰写并上线于 2026-12-12。

两道评测题都出现 fee，只能说明它们共享一个词。把共享词数除以两题用过的不同词数，可以先筛出值得一起看的题，再由人判断它们是否真的在问同一件事。

## 运行实验

将示例保存为 `RagTokenOverlap.java`，用 JDK 17 执行 `java RagTokenOverlap.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagTokenOverlap {
  static double overlap(Set<String> a, Set<String> b) {
    var union = new HashSet<>(a);
    union.addAll(b);
    var both = new HashSet<>(a);
    both.retainAll(b);
    return union.isEmpty() ? 0.0 : (double) both.size() / union.size();
  }

  public static void main(String[] args) {
    var actual1 = overlap(Set.of("fee"), Set.of("fee", "late"));
    if (!Objects.equals(actual1, 0.5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = overlap(Set.of(), Set.of());
    if (!Objects.equals(actual2, 0.0)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
0.5
0.0
```

共有词只有 fee，合并后有两个不同词，比例为一半。双方都空时示例明确定义得分为零。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

加入一个否定词后再算重叠率。两个问题可能仍然共享多数词，人工复核要比较它们是否要求相反的答案。

## 思考

两个问题共享所有词时，词序还可能改变什么？
