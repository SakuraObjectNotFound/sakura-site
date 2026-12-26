---
title: "40 个请求怎么变成 360 次调用？给 Java 工作流算重试预算"
description: "从依赖图算出最坏调用量，再用截止时间、并行上限和终态报告限制重试。"
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Agent Workflows"]
draft: false
---

40 个订单各查一次库存。工作流允许失败后再试两次，底下的客户端也允许再试两次。在每次都用尽额度的情况下，一个订单能触发 3 × 3 次下游尝试。把重试集中到一层，同样的输入降到最多 120 次。若 40 个订单各查三个独立仓库，两种上限又要分别乘三。

## 怎样判断 360 次尝试会不会压垮下游

把这 40 单当作一批，360 是整批的尝试上限。若分十秒发完，平均每秒 36 次，若都挤在一秒内就成了每秒 360 次。客户端超时后，服务器可能还在处理上一轮，所以同时在途的数量还要另记。实验先在本地替身上进行，避免把重试流量打到生产服务。

读 [Apache Dubbo 的集群容错说明](https://dubbo.apache.org/zh-cn/blog/2018/08/22/dubbo-%E9%9B%86%E7%BE%A4%E5%AE%B9%E9%94%99/) 时先标出谁决定重试。再对照 [Sentinel 的流量控制文档](https://sentinelguard.io/zh-cn/docs/flow-control.html)，把每秒通过的请求数和同时处理的线程数分开。下面这张表假设全部失败，且没有截止时间提前终止调用。

| 工作流重试 | 客户端重试 | 40 单最多尝试 | 下游拒绝一次后应查 |
| --- | --- | --- | --- |
| 0 | 0 | 40 | 首次失败的原因 |
| 2 | 0 | 120 | 流程剩余时间 |
| 0 | 2 | 120 | 客户端退避记录 |
| 2 | 2 | 360 | 两层尝试编号能否对应 |

<span id="case-java-workflow-dependencies"></span>

## 找出助手工作流中可以开始的步骤

撰稿步骤等检索，也可能等去重。只盯着刚刚完成的一项，容易把草稿过早放进队列。把所有前置任务列出来，逐项同完成集合核对。

```java
import java.util.*;

public class WorkflowDependencies {
  static boolean ready(String node, Set<String> needs, Set<String> done) {
    return !done.contains(node) && done.containsAll(needs);
  }

  public static void main(String[] args) {
    var actual1 = ready("draft", Set.of("find"), Set.of("find"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = ready("draft", Set.of("find", "clean"), Set.of("find"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

find 已完成时可以释放只依赖它的 draft。增加尚未完成的 clean 依赖后，就绪条件随之失败。

<span id="case-java-workflow-fanout"></span>

## 把文档扇出任务控制在剩余配额内

资料清单里重复出现同一份文档，而这一轮只有几个处理名额。先去重，再按原顺序分配额度，才能解释为什么某份文件进了队列、另一份还在等。

```java
import java.util.*;

public class WorkflowFanout {
  static List<String> dispatch(List<String> docs, int slots) {
    return docs.stream().distinct().limit(slots).toList();
  }

  public static void main(String[] args) {
    var actual1 = dispatch(List.of("a", "a", "b", "c"), 2);
    if (!Objects.equals(actual1, List.of("a", "b"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = dispatch(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
[a, b]
[]
```

同一文档 a 只获得一个位置，b 可以填入第二个。零配额不会向工作线程派发任务。

<span id="case-java-workflow-retry-class"></span>

## 按步骤副作用决定是否重试

评分请求超时和支付请求超时，在日志里都只有“超时”两个字。前者可以重新算一次，后者得先核对交易是否落账。把步骤的副作用随错误一起交给重试策略。

```java
import java.util.*;

public class WorkflowRetryClass {
  static String recover(boolean readOnly, boolean transientFailure) {
    if (!transientFailure) return "inspect";
    return readOnly ? "retry" : "reconcile";
  }

  public static void main(String[] args) {
    var actual1 = recover(true, true);
    if (!Objects.equals(actual1, "retry")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = recover(false, true);
    if (!Objects.equals(actual2, "reconcile")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
retry
reconcile
```

两次都属于暂时故障，但只读操作可以重试，带写入的操作先进入核对状态。

<span id="case-java-workflow-loop-limit"></span>

## 检测反复回到同一步的助手

助手回到检索步骤补一份材料，很可能是正常行为。第三次、第四次又回来时，值班的人就需要看见这条来回走过的路径。用访问记录给停下交接的时机定个边界。

```java
import java.util.*;

public class WorkflowLoopLimit {
  static boolean inspect(List<String> history, String node) {
    return Collections.frequency(history, node) >= 4;
  }

  public static void main(String[] args) {
    var actual1 = inspect(List.of("find", "find", "find"), "find");
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = inspect(List.of("find", "find", "find", "find"), "find");
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
false
true
```

首次抵达加三次回访共四次。阈值按访问次数统计，测试里三个和四个元素覆盖了边界两侧。

<span id="case-java-workflow-step-deadline"></span>

## 给子步骤传递剩余时间预算

用户请求只剩两秒，下一个检索步骤却默认能等十秒。开工前重新算一次剩余额度，把较短的时限传下去，子任务才会和调用它的人在同一刻收手。

```java
import java.util.*;

public class WorkflowStepDeadline {
  static long allowance(long deadline, long now, long stepCap) {
    if (stepCap < 0) throw new IllegalArgumentException();
    return now >= deadline ? 0 : Math.min(stepCap, deadline - now);
  }

  public static void main(String[] args) {
    var actual1 = allowance(100, 80, 50);
    if (!Objects.equals(actual1, 20L)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = allowance(100, 100, 50);
    if (!Objects.equals(actual2, 0L)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
20
0
```

父期限还剩 20 时，即使步骤上限为 50，也只能得到 20。恰好到期时返回零。

<span id="case-java-workflow-join"></span>

## 为并行子任务设置汇合条件

并行检索需要两份材料。收件箱里有两封完成通知，却可能都是同一个检索器发来的。汇合条件应该说清等的是哪两个任务，而不单是还差几封通知。

```java
import java.util.*;

public class WorkflowJoin {
  static boolean joined(Set<String> expected, List<String> signals) {
    return !expected.isEmpty() && new HashSet<>(signals).containsAll(expected);
  }

  public static void main(String[] args) {
    var actual1 = joined(Set.of("a", "b"), List.of("a", "a"));
    if (!Objects.equals(actual1, false)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = joined(Set.of("a", "b"), List.of("b", "a"));
    if (!Objects.equals(actual2, true)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
false
true
```

两条 a 通知只代表一个完成任务。通知顺序为 b、a 时两者都已完成，可以汇合。

<span id="case-java-workflow-terminal-report"></span>

## 把部分完成的工作流汇总给用户

风险一节还空着，成本一节已经写完。如果页面只报“任务结束”，读者就不知道哪些内容可以拿走。逐项比对承诺的章节与现有正文，把空缺直接列给读者。

```java
import java.util.*;

public class WorkflowTerminalReport {
  static List<String> outstanding(List<String> planned, Map<String, String> outputs) {
    return planned.stream().filter(k -> outputs.getOrDefault(k, "").isBlank()).toList();
  }

  public static void main(String[] args) {
    var actual1 = outstanding(List.of("cost", "risk"), Map.of("cost", "ok"));
    if (!Objects.equals(actual1, List.of("risk"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = outstanding(List.of("risk"), Map.of("risk", " "));
    if (!Objects.equals(actual2, List.of("risk"))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
[risk]
[risk]
```

只有 cost 有正文时，risk 进入未完成列表。单有一个值为空白的键也不能算交付。

## 参考资料

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Java 17 · HashSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)

## 读后有感

工作流说只再试两次，客户端也说只再试两次。两边都很克制，仓库那边却可能收到 360 次查询。我会在仓库入口再数一遍，把还在排队就过期的请求和上游放弃后仍占着连接的请求分开。

## 思考

还剩 90 毫秒，按约定要先等 60 毫秒，查库存通常又要 50 毫秒。你愿意再等这一次吗？页面怎样回复才不会把“没查到”写成“没货”？
