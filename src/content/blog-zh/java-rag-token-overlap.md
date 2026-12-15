---
title: "用词集合快速筛查重复问题"
description: "两个问题像双胞胎，先把用词摊开比一比。评测集中近似问题会让某类需求获得过高权重。先用两个已分词集合的交并比提出疑似对，再让人判断同义和否定词。"
pubDate: "2026-08-14"
updatedDate: 2026-12-15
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

## 把寄件人和收件人交换，词集完全没变

工单里有两句短话，“甲寄给乙”和“乙寄给甲”。另有一句把“寄给”换成“发给”。让词集相似度做一次候选筛查，再加上有顺序的寄件人与收件人检查。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var base = List.of("A","sends","B");
for (var row : List.of(List.of("B","sends","A"), List.of("A","ships","B"))) {
    double similarity = overlap(new HashSet<>(base), new HashSet<>(row));
    boolean roles = base.get(0).equals(row.get(0)) && base.get(2).equals(row.get(2));
    System.out.println(similarity + " " + roles);
}
```

**新增输出**

```text
1.0 false
0.5 true
```

第一句把人物角色整个调换，相似度反而满分。第二句保留方向，只换了一个动词，交集两个词、并集四个词，得分只有一半。若用 0.8 直接合并，就会把这两个例子都处理反。

把高重叠结果留给下一步核对角色、否定词和数量。这里固定位置只适合三词样例。真实句子若无法稳定识别方向，保留两条原始问题更便于追查。

## 参考资料

- [按文档分组划分检索评测集](/zh/blog/java-rag-split-by-doc/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

加入一个否定词后再算重叠率。两个问题可能仍然共享多数词，人工复核要比较它们是否要求相反的答案。

## 思考

两个问题共享所有词时，词序还可能改变什么？
