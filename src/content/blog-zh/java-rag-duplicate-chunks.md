---
title: "别让重叠切片重复占满上下文"
description: "同一句话戴着三个切片编号来排队了。滑窗索引可能重复返回同一个段落。按稳定段落 ID 保留最靠前的出现，再截取预算，观察多出来的位置能否装入另一份证据。"
pubDate: "2026-08-08"
updatedDate: 2026-12-15
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-08，实际撰写并上线于 2026-12-12。

检索器找回五段文字，最靠前的两段恰好都出自同一份材料。先截取再去重，第二个来源可能永远到不了模型。用一份有重叠的候选列表，把两个操作的顺序验清楚。

## 运行实验

将示例保存为 `RagDuplicateChunks.java`，用 JDK 17 执行 `java RagDuplicateChunks.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class RagDuplicateChunks {
  static List<String> select(List<String> ranked, int k) {
    return ranked.stream().distinct().limit(k).toList();
  }

  public static void main(String[] args) {
    var actual1 = select(List.of("a", "a", "b"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = select(List.of(), 2);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
[a, b]
[]
```

先截两项会得到两个 a。去重在先时第二个位置才留给 b，因此处理顺序本身就是被测试的规则。

## 切片编号不同，正文却有一半相同

一页手册按位置切成三段，检索结果还混入第一段的副本。只按标识去重后，第二段仍有一半与第一段重叠。用小整数代替词元位置，量一量每个名额究竟买到多少新内容。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var spans = Map.of("a", List.of(0,1,2,3), "b", List.of(2,3,4,5),
                   "c", List.of(6,7,8,9));
var seen = new HashSet<Integer>();
for (String id : select(List.of("a","a","b","c"), 3)) {
    int before = seen.size();
    seen.addAll(spans.get(id));
    System.out.println(id + " " + (seen.size() - before) + " " + seen.size());
}
```

**新增输出**

```text
a 4 4
b 2 6
c 4 10
```

第二列是新增位置数，第三列是累计覆盖。三段长度之和为十二，实际只覆盖十个位置。若只剩两个名额，a 和 c 覆盖八个位置，比 a 和 b 多两个。但关键条件可能恰好写在位置 4 和 5。

位置比较必须限定在同一份文档的同一修订中。相邻块若共同组成一句话，我会先拼接连续区间，保留原始出处，再把空出来的预算给其他证据。

## 参考资料

- [切块重叠时算清下一块起点](/zh/blog/java-ai-workshop-overlap-stride/)
- 2026-08-01 · [RAG Repo · Evaluating your RAG system](https://rag-repo.org/blog/evaluating-your-rag-system/)

## 读后有感

把重复段落换成措辞相似但 ID 不同的段落。精确去重会保留它们，语义去重需要另设阈值并抽检误删。

## 思考

保留相邻段落何时比去重更有价值？
