---
title: "合并多次分类的投票结果"
description: "三个模型投出了三个答案，谁来宣布散会？三个提示模板给同一问题打标签。只有超过半数才通过；平票或各投一类时进入复核，同时保留每票的模板版本。"
pubDate: "2026-11-15"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-15，实际撰写并上线于 2026-12-12。

三个分类器有两个投给 A，处理起来很直观。麻烦出在两票各执一词的时候：若代码取遍历中最先遇见的类别，换个次序就可能把同一张单派到别处。

## 运行实验

将示例保存为 `DecisionVotes.java`，用 JDK 17 执行 `java DecisionVotes.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionVotes {
  static String majority(List<String> votes) {
    for (String v : votes) if (Collections.frequency(votes, v) > votes.size() / 2) return v;
    return "review";
  }

  public static void main(String[] args) {
    var actual1 = majority(List.of("A", "A", "B"));
    if (!Objects.equals(actual1, "A")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = majority(List.of("A", "B"));
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
A
review
```

两张 A 超过三票的一半。两票各一时没有严格多数，因此迭代顺序不会任选一个获胜者。

## 参考资料

- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

用三个措辞近似的提示进行投票。模型错误可能高度相关，三票一致不能单独作为准确率估计。

## 思考

模型投票错误高度相关时，怎样构造更有意义的复核？
