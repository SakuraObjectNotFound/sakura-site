---
title: "How 40 requests become 360 calls in a Java workflow"
description: "Bound worst-case calls from a dependency graph, then enforce deadlines, concurrency limits and final states."
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Agent Workflows"]
draft: false
summaryZh: "从依赖图算出最坏调用量，再用截止时间、并行上限和终态报告限制重试。"
---

One order needs a stock check. The workflow hands it to a client, which sends a request to the warehouse. No reply. The client makes two more attempts before reporting failure to the workflow. The warehouse may already have seen three queries. The workflow has logged just one failure.

The workflow also allows two retries. Each time it calls the client, the client starts counting afresh. At worst that’s 3 × 3 = 9 queries per order, or 360 for forty orders. Put retries in one layer and the same forty orders produce at most 120 queries. Checking three warehouses independently per order triples both limits.

## Would 360 attempts overload the service?

The 360 attempts are a ceiling for a batch. Spread over ten seconds they average 36 per second. Compressed into one second they reach 360 per second. A server may still be working when a client times out, so measure concurrent work separately. Rehearse against a local stub.

Use [Apache Dubbo on cluster fault tolerance](https://dubbo.apache.org/zh-cn/blog/2018/08/22/dubbo-%E9%9B%86%E7%BE%A4%E5%AE%B9%E9%94%99/) to identify who owns retries. [Sentinel on flow control](https://sentinelguard.io/zh-cn/docs/flow-control.html) distinguishes request rate from concurrent threads. Assume every attempt fails and no deadline cuts off a retry.

| Workflow retries | Client retries | Maximum for 40 orders | Inspect after a rejection |
| --- | --- | --- | --- |
| 0 | 0 | 40 | Initial failure |
| 2 | 0 | 120 | Remaining workflow time |
| 0 | 2 | 120 | Client backoff |
| 2 | 2 | 360 | Matching attempt IDs across layers |

<span id="case-java-workflow-dependencies"></span>

## Find workflow steps whose prerequisites are complete

Drafting may depend on both retrieval and deduplication. Receiving a completion notice for one prerequisite is a good moment to check the entire dependency set before releasing the draft job.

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

Completed retrieval releases a draft depending on retrieval alone. Adding unfinished cleanup blocks it.

<span id="case-java-workflow-fanout"></span>

## Bound document fan-out by the remaining allowance

A document appears twice in a list that has only a few processing slots. Deduplicate in input order before spending the slots. The resulting sequence explains which file ran and which still has to wait.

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

Document a occupies one slot and leaves room for b. Zero allowance produces no work for the executor.

<span id="case-java-workflow-retry-class"></span>

## Choose retry behaviour from a step's side effects

A scoring request and a payment request can both time out. One may be recalculated; the other needs a transaction check first. Give the retry policy the operation’s side effects as well as the failure reason.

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

Both failures are transient. The read can retry while the write first enters reconciliation.

<span id="case-java-workflow-loop-limit"></span>

## Detect a workflow repeatedly revisiting one step

Returning to retrieval once can be a reasonable way to fill a gap. Several more visits deserve a trace a human can read. Count visits to the same step and preserve the path when the workflow stops.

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

Here `true` means stop for inspection. Count the initial visit and three returns to make four. We’re counting visits to `find` in the workflow. Two internal retries by its client won’t add two more `find` entries.

<span id="case-java-workflow-step-deadline"></span>

## Pass a remaining deadline to each workflow step

Count in milliseconds. The page promises to wait until millisecond 100. The stock check starts at 80 and normally allows up to 50 milliseconds. What timeout should it get this time?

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

100 − 80 leaves 20 milliseconds. Take the smaller of 20 and 50. At 100 the function returns 0 and the caller can skip the request. If there’s a delay before a retry, read the clock again after the wait. This function sets a waiting budget. Check the warehouse logs to see whether the previous query stopped.

<span id="case-java-workflow-join"></span>

## Join parallel research tasks by task ID

A parallel search expects two sources. Two completion notices in the inbox may both belong to the same retriever. Record which task IDs have finished before releasing the combined result.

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

Two notices for a still represent one task. Notices for b followed by a satisfy both prerequisites.

<span id="case-java-workflow-terminal-report"></span>

## Report a partial workflow result accurately

The cost section is written and the risk section is empty. A generic completion message leaves the reader guessing what can be used. Compare the promised sections with the actual text and name the missing work.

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

With only cost populated, risk remains outstanding. A present key containing whitespace is still missing usable content.

## Sources

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)
- [Java 17 · HashSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)

## Reflection

The workflow promises just two retries. So does the client. Such restraint, and the warehouse can still see 360 calls. I’d count actual arrivals there and separate requests that expired in line from those still holding connections after the caller gave up.

## A question to consider

There are 90 ms left, a 60 ms wait before retrying and a stock check that usually takes 50 ms. Would you wait for another try? How would you distinguish an unanswered check from an empty shelf?
