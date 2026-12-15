---
title: "在检索评测里还原当时可见的版本"
description: "拿今天的资料考昨天的检索器，考卷里就藏了答案。用今天的手册回答去年的问题会泄露未来信息。固定评测截止日，筛选已发布的快照；多版本文档还应按文档 ID 取当时最新版本。"
pubDate: "2026-08-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "RAG Evaluation"]
---

> 系列编排日期为 2026-08-29，实际撰写并上线于 2026-12-12。

用七月的问题回放检索时，八月才补进手册的一条说明很容易让系统答得格外好。先冻结答题当天可见的版本，再比较候选段落，分数才对应当时能做的判断。

## 运行实验

将示例保存为 `RagFreshness.java`，用 JDK 17 执行 `java RagFreshness.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.time.*;
import java.util.*;

public class RagFreshness {
  static boolean eligible(String issued, String cutoff) {
    return !LocalDate.parse(issued).isAfter(LocalDate.parse(cutoff));
  }

  public static void main(String[] args) {
    var actual1 = eligible("2026-07-01", "2026-07-01");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = eligible("2026-07-02", "2026-07-01");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

比较使用日历日期，同日发布可以入选。截止日之后一天的版本在建立候选集时就被排除。

## 参考资料

- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

在截止日当天添加一份修订。这里按日含边界；一天内多次发布的系统需要用带时区的时间戳。

## 思考

撤回的政策在历史回放中应该何时消失？
