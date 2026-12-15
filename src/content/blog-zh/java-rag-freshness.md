---
title: "在检索评测里还原当时可见的版本"
description: "拿今天的资料考昨天的检索器，考卷里就藏了答案。用今天的手册回答去年的问题会泄露未来信息。固定评测截止日，筛选已发布的快照；多版本文档还应按文档 ID 取当时最新版本。"
pubDate: "2026-08-29"
updatedDate: 2026-12-15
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

## 撤回当天还能搜到旧规则吗

站内公告在三月一日发布，三月十日起撤回，替代公告要到三月十二日才出现。有人在十一日问了问题。今天重跑检索时，哪一版可以当作当时可见的证据？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
String issued = "2025-03-01", removed = "2025-03-10";
for (String day : List.of("2025-03-09","2025-03-10","2025-03-11","2025-03-12")) {
    boolean old = eligible(issued, day) && !eligible(removed, day);
    boolean fresh = eligible("2025-03-12", day);
    System.out.println(day + " " + old + " " + fresh);
}
```

**新增输出**

```text
2025-03-09 true false
2025-03-10 false false
2025-03-11 false false
2025-03-12 false true
```

旧版在发布日开始可见，撤回日当天就退出，形成左闭右开的区间。十日和十一日都没有可引用的公告。若只挑发布时间最晚且不晚于提问日的记录，十一日仍会把已撤回的旧版交给用户。

若发布日期和检索索引实际可见时间不同，分别记录两者。按小时回放时还要固定时区。只有实际对用户开放的资料才能计入当次可答范围。

## 参考资料

- [给回答里的引用编号做范围检查](/zh/blog/java-citation-ids/)
- 2026-08-26 · [MLCommons · End-to-End RAG Inference Benchmark](https://mlcommons.org/2026/08/endtoend-inference/)

## 读后有感

在截止日当天添加一份修订。这里按日含边界；一天内多次发布的系统需要用带时区的时间戳。

## 思考

撤回的政策在历史回放中应该何时消失？
