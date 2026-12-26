---
title: "断电后从哪一步继续？给智能体做一次恢复演练"
description: "在分配稿号、保存进度与等待审批之间逐次中断，用台账查出被重做的步骤。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Agent Workflows", "AI News", "langchain4j"]
draft: false
---

一篇稿子还没有稿号，怎么查它领过号没有？送去领号之前，先给这次请求编个号，譬如 R7，存下来。领号服务能凭 R7 查到分配结果。用两份空台账各演一次，假设两次演练里服务都发了稿号 42。

| 停机时刻 | 重启后查本地台账 | 按 R7 接着做什么 |
| --- | --- | --- |
| 刚领到 42，还没记账 | 空 | 向领号服务查回 42，补记到台账 |
| 台账已写，进度还没保存 | 已有 42 | 沿用台账上的 42 |

两次重启读到的进度都停在领号之前。这个供重启续用的进度记录叫检查点。核对完台账，把 42 记入检查点，就能接着等编辑批准。若只看旧进度往下跑，两次都有可能又领一个号。

<span id="case-java-workflow-transitions"></span>

## 为资料整理助手定义状态转换

还在搜集资料的时候，一条“批准”通知提前到了。明确定义当前状态能接哪些事件，这条通知就不会越过撰稿和审核，直接把空草稿送去交付。

```java
import java.util.*;

public class WorkflowTransitions {
  static String step(String state, String event) {
    return switch (state + "/" + event) {
      case "collect/ready" -> "draft";
      case "draft/submit" -> "review";
      case "review/approve" -> "done";
      default -> state;
    };
  }

  public static void main(String[] args) {
    var actual1 = step("draft", "submit");
    if (!Objects.equals(actual1, "review")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = step("collect", "approve");
    if (!Objects.equals(actual2, "collect")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
review
collect
```

在草稿态提交会转入审核。采集态直接收到批准则保持原状，避免越过尚未生成的产物。

<span id="case-java-workflow-checkpoint"></span>

## 从已提交的检查点恢复草稿生成

资料抓取已经提交，草稿还没写完，服务便重启了。恢复器要找的是第一项没有可靠产物的工作。把“已开始”和“已提交”在记录里分清，就能少做一次重复调用。

```java
import java.util.*;

public class WorkflowCheckpoint {
  static String restart(Set<String> committed) {
    return List.of("fetch", "draft", "review").stream()
        .filter(n -> !committed.contains(n))
        .findFirst()
        .orElse("done");
  }

  public static void main(String[] args) {
    var actual1 = restart(Set.of("fetch"));
    if (!Objects.equals(actual1, "draft")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = restart(Set.of("fetch", "draft", "review"));
    if (!Objects.equals(actual2, "done")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
draft
done
```

只记录 fetch 时，恢复位置是 draft。所有阶段都有完成记录时返回 done，无需重新调用模型。

<span id="case-java-workflow-artifact-ref"></span>

## 通过不可变产物引用传递长文档

长报告写完以后，下一个步骤往往只需要知道去哪里读它。传递地址时也带上修订号，否则稍后重放同一次任务，读到的可能已经是编辑后的另一份报告。

```java
import java.util.*;

public class WorkflowArtifactRef {
  static boolean resolves(String key, long rev, String actualKey, long actualRev) {
    return key.equals(actualKey) && rev == actualRev;
  }

  public static void main(String[] args) {
    var actual1 = resolves("draft", 2, "draft", 2);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = resolves("draft", 2, "draft", 3);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

交接单写的是 `draft` 第 2 版。第一次拿来的正好是第 2 版，第二次同名文件已经改到第 3 版，程序只好停下来。这几行能发现拿错了稿，能不能取回第 2 版，还得看保存稿件的地方有没有留底。

<span id="case-java-workflow-human-resume"></span>

## 恢复人工确认中的工作流

审核员打开旧通知点了通过，但这份草稿昨天就已经交付。先看实例是否仍在等人工决定，再接受审核结果，迟来的点击就能有一个确定的处理方式。

```java
import java.util.*;

public class WorkflowHumanResume {
  static String reviewed(String state, boolean approved) {
    if (!state.equals("waiting")) return state;
    return approved ? "deliver" : "edit";
  }

  public static void main(String[] args) {
    var actual1 = reviewed("waiting", false);
    if (!Objects.equals(actual1, "edit")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reviewed("done", true);
    if (!Objects.equals(actual2, "done")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
edit
done
```

等待状态收到拒绝时回到编辑。已经完成的实例再收到同意时保留终态。

<span id="case-release-lab-agent-checkpoint-restart"></span>

## 重启之后，智能体该从哪一步接着做

LangChain4j 1.13.0 增加了持久化与恢复智能体执行状态的能力。恢复测试需要看得见的副作用，否则整段重跑也可能得到同一段回答。 [langchain4j/langchain4j 1.13.0 · 2026-04-09](https://github.com/langchain4j/langchain4j/releases/tag/1.13.0)

### 重启后，稿号有没有分配两次

让测试流程依次领号、读稿、输出摘要。领号服务每分配一个稿号都在测试台账末尾另写一行。同一请求也不覆盖旧行，否则发了两次号，最后仍可能只看见一行。

读完稿就保存进度，结束进程。另启一个 Java 进程，恢复同一次执行。按原请求号查台账，应该只有一次分配。再到输出里找摘要，核对摘要上的稿号与台账一致，免得少跑了一步也算通过。

<span id="case-release-lab-agent-monitor-suspended"></span>

## 暂停等人审核时，监控页面应该显示什么

LangChain4j 1.24.0 的 AgentMonitor 增加了对暂停状态的支持。同样是几十秒没有新输出，可能是模型还在生成，也可能是流程正等人签字。 [langchain4j/langchain4j 1.24.0 · 2026-11-18](https://github.com/langchain4j/langchain4j/releases/tag/1.24.0)

### 把暂停前后两条事件并排看

给本地演示流程设置一个人工审核点。记录暂停前的最后一条可见事件、等待期间的状态和恢复后的第一条事件。等候期间刷新监控页，核对它能把审核中的任务与已经完成的任务区分开。再让第二个任务直接结束，两条记录应同时留在正确的状态栏。

<span id="case-release-lab-agent-topology-trace"></span>

## 读一份智能体执行报告，区分画出来的分支和走过的分支

LangChain4j 1.12.1 加入智能体拓扑与执行过程的 HTML 报告。一张流程图可以画出三条路，一次调用只走其中一条。 [langchain4j/langchain4j 1.12.1 · 2026-03-05](https://github.com/langchain4j/langchain4j/releases/tag/1.12.1)

### 缺地址的订单该走哪条分支

给测试工作流留两个明确出口：订单已完成就生成收据，缺少地址就请求补填。用固定输入各跑一次，分别保存报告，记录本次经过的节点、节点的先后次序和最后交给调用方的结果。两份报告都应该能找到同一个分流点，但完成订单那次应只记录生成收据的实际调用。

## 参考资料

- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)

## 读后有感

重启后最诱人的按钮大概是“再领一个号”。可稿号 42 兴许已经发出去了，只差本地台账那一笔。给同一篇稿子领上两个号，编辑还得问我，另一篇打算什么时候交。

## 思考

台账打不开，领号服务却能按原请求查到 42。给等稿号的编辑回一句话，哪件事已经能确认，哪件事还得补？要防着重启再领一次，先把哪个按钮收起来？
