---
title: "用影子路由量化版本间分歧"
description: "让新旧版本一起判卷，只让一位真的发成绩单。新模型先在后台对同一工单给出建议，真实路由仍取现有结果。对齐工单 ID 后统计同一题的分歧，再盲审分歧样本。"
pubDate: "2026-11-26"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Decision Models"]
---

> 系列编排日期为 2026-11-26，实际撰写并上线于 2026-12-12。

新旧路由器同时读一张工单，只有旧版真正派单。到下班时，拿着两份结果按工单号对齐。两边都有答案的部分可以比较，缺了一侧的单要另记。

## 运行实验

将示例保存为 `DecisionShadow.java`，用 JDK 17 执行 `java DecisionShadow.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class DecisionShadow {
  static long disagree(Map<String, String> live, Map<String, String> shadow) {
    return live.entrySet().stream()
        .filter(e -> shadow.containsKey(e.getKey()) && !e.getValue().equals(shadow.get(e.getKey())))
        .count();
  }

  public static void main(String[] args) {
    var actual1 = disagree(Map.of("q", "a"), Map.of("q", "b"));
    if (!Objects.equals(actual1, 1L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = disagree(Map.of("q", "a"), Map.of());
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
1
0
```

同一个 q 有两种标签时计一处分歧。候选缺答时没有配对，计零的含义是未比较。

## 影子版本零分歧，少处理了哪几单

线上处理了三张单，影子版本只返回两张，其中一张甚至找不到对应的线上记录。周报写着“零分歧”。我们补上一列覆盖率，再把人工答案放到双方都答过的那一行。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var live = Map.of("a","send", "b","hold", "c","send");
var shadow = Map.of("a","send", "d","hold");
var common = new TreeSet<>(live.keySet());
common.retainAll(shadow.keySet());
System.out.println(disagree(live, shadow));
System.out.println(common.size() + "/" + live.size());
System.out.println(disagree(Map.of("a","hold"), shadow));
```

**新增输出**

```text
0
1/3
1
```

可比较的只有 a，线上和影子都选择发送，人工却要求暂缓。b 和 c 在影子侧缺失，d 在生产侧没有配对。分歧计数为零同时遮住了两个问题，只有三分之一的数据可比，唯一可比的决定还一起错了。

上线评审我会分列未配对原因、配对后的分歧率和抽审正确率。两边完全没有交集时标为不可比较，并核对请求编号与采集时间范围。

## 参考资料

- [逐题比较两个检索版本](/zh/blog/java-rag-paired-delta/)
- 2026-11-20 · [Spring AI 2.1.0 · Decision models and sessions](https://spring.io/blog/2026/11/20/spring-ai-2-1-0-GA-available-now/)

## 读后有感

给候选模型制造一次漏答。当前函数只统计配对分歧，缺失样本需要单独的覆盖计数。

## 思考

两个版本都答错但结论一致，影子比较能发现吗？
