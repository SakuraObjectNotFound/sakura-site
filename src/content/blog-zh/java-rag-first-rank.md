---
title: "找出正确段落第一次出现的位置"
description: "正确段落确实来了，可它排在第几位？两个搜索器都命中同一份指南，但一个把它排在第五。记录首个相关段落的倒数排名，缺席时贡献零分。"
pubDate: "2026-08-05"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-05，实际撰写并上线于 2026-12-12。

同一段正确材料出现在第二位和第十位，对翻阅结果的人是两种体验。给每道题记下第一条有关证据的名次，能看见“找到了”这三个字藏住的差距。

## 运行实验

将示例保存为 `RagFirstRank.java`，用 JDK 17 执行 `java RagFirstRank.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagFirstRank {
  static double reciprocal(List<String> ids, String wanted) {
    int rank = ids.indexOf(wanted);
    return rank < 0 ? 0.0 : 1.0 / (rank + 1);
  }

  public static void main(String[] args) {
    var actual1 = reciprocal(List.of("a", "b"), "b");
    if (!Objects.equals(actual1, 0.5)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reciprocal(List.of("a"), "b");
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

列表下标从零开始，排名从一开始。第二位命中贡献二分之一，未出现贡献零。

## 参考资料

- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

把相关段落往后挪一位，观察排名越靠前时损失越明显。若任务必须集齐多份证据，单看首个命中会遗漏什么？

## 思考

哪种排名变化会改变阅读成本，却不改变首个命中？
