---
title: "合并多次分类的投票结果"
description: "三个模型投出了三个答案，谁来宣布散会？三个提示模板给同一问题打标签。只有超过半数才通过；平票或各投一类时进入复核，同时保留每票的模板版本。"
pubDate: "2026-11-15"
updatedDate: 2026-12-15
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

## 同一条证据投了三次票

三个分类请求都引用了同一份旧手册，另外两个分别查过新版说明和变更记录。把五次回答并排放好，再试一次每个来源只保留第一票的实验。多数意见会改变吗？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var votes = List.of("allow","allow","allow","hold","hold");
var sources = List.of("old","old","old","guide","log");
var first = new LinkedHashMap<String, String>();
for (int j = 0; j < votes.size(); j++) {
    first.putIfAbsent(sources.get(j), votes.get(j));
}
System.out.println(majority(votes));
System.out.println(majority(new ArrayList<>(first.values())));
System.out.println(majority(List.of("allow","hold")));
```

**新增输出**

```text
allow
hold
review
```

逐次计票时旧手册支持的结论拿了五票中的三票。按来源合并后暂缓拿到三票中的两票。末行双方各半，没有严格多数。结论翻转只能说明它对重复来源很敏感，新版说明和变更记录也可能来自同一人。

我会把翻转的案例送人核对版本、生效时间和原句。同源内部若互相矛盾，先展示冲突。取第一票只适合这次敏感性实验，不能充当正式裁决。

## 参考资料

- [用前两名分差识别难判案例](/zh/blog/java-decision-margin/)
- 2026-11-09 · [Spring AI 2.1.0-RC2](https://spring.io/blog/2026/11/09/spring-ai-2-1-0-RC2-available-now/)

## 读后有感

用三个措辞近似的提示进行投票。模型错误可能高度相关，三票一致不能单独作为准确率估计。

## 思考

模型投票错误高度相关时，怎样构造更有意义的复核？
