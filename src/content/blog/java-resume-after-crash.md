---
title: "Where should an agent resume after a crash?"
description: "Interrupt ID allocation, progress saves and approval waits, then use a ledger to spot repeated work."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Agent Workflows", "AI News", "langchain4j"]
draft: false
summaryZh: "在分配稿号、保存进度与等待审批之间逐次中断，用台账查出被重做的步骤。"
---

How can we check whether a manuscript got a number when we don’t know the number? Before applying, give the request its own ID, say R7, and save it. Assume the issuing service supports lookup by R7. Start two separate rehearsals with empty ledgers. In each one the service issues manuscript number 42.

| When power fails | Local ledger after restart | Next step for R7 |
| --- | --- | --- |
| Just after issue, before recording 42 | Empty | Look up 42 at the issuing service and record it locally |
| After recording 42, before saving progress | Contains 42 | Reuse the recorded 42 |

Both restarts see progress saved just before allocation. That record of where to resume is a checkpoint. Once the ledger is in order, checkpoint 42 and wait for the editor. Following the old checkpoint alone could allocate another number in either run.

<span id="case-java-workflow-transitions"></span>

## Define transitions for a research assistant

An approval notice arrives while the workflow is still collecting material. Define which events each state accepts so an early notice cannot move an unwritten draft straight to delivery.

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

Submitting a draft enters review. Approval during collection leaves state unchanged because the artefact does not yet exist.

<span id="case-java-workflow-checkpoint"></span>

## Resume drafting from a committed checkpoint

The fetch has committed its result, the draft is unfinished and the service restarts. Resume at the first step that lacks a committed output. A record that work began carries a different promise from one that its result is ready.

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

With only fetch committed, drafting is next. A fully committed pipeline returns done and needs no additional model call.

<span id="case-java-workflow-artifact-ref"></span>

## Pass immutable artefact references between steps

The next step in a workflow often needs a reference to a long report. Carry the revision with its location so replaying the same step later retrieves the document the original run saw.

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

The handover asks for revision 2 of `draft`. That’s what arrives the first time. On the next run the same name points to revision 3 and the check fails. These lines can detect a mismatch. Recovering revision 2 depends on whether the store kept it.

<span id="case-java-workflow-human-resume"></span>

## Resume a workflow after a human review

A reviewer follows an old notification and clicks approve on a draft delivered yesterday. Check that the instance is still waiting for a decision before consuming the result.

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

A rejection while waiting reopens editing. Approval on an already completed run leaves the terminal state intact.

<span id="case-release-lab-agent-checkpoint-restart"></span>

## Finding the correct restart point for an agent

LangChain4j 1.13.0 made agent execution state persistable and recoverable. A restart test needs an observable side effect. Otherwise a complete rerun can look exactly like a successful resume. [langchain4j/langchain4j 1.13.0 · 2026-04-09](https://github.com/langchain4j/langchain4j/releases/tag/1.13.0)

### Count manuscript IDs across a restart

Have the test workflow allocate a number, read the manuscript and produce a summary. Ask the issuing service to append a line to the test ledger for every allocation. Overwriting the row for a repeated request could hide a second allocation.

Save progress after reading, stop the process and resume the same run in a new Java process. Look up the original request ID. There should be one allocation. Find the summary in the output and match its manuscript number to the ledger. That catches a recovery that skipped the final step too.

<span id="case-release-lab-agent-monitor-suspended"></span>

## Showing a suspended agent in the monitor

LangChain4j 1.24.0 added suspension support to AgentMonitor. A quiet stream of output could mean work is still running or that a person now holds the next decision. [langchain4j/langchain4j 1.24.0 · 2026-11-18](https://github.com/langchain4j/langchain4j/releases/tag/1.24.0)

### The last event before a pause and the first after it

Give a local demo workflow one human review step. Record its last visible event before suspension, the state while it waits and its first event after resumption. Refresh the monitor during the wait. Check that the waiting task stays distinguishable from a finished one. Complete a second task directly and verify that the two rows remain in their proper states.

<span id="case-release-lab-agent-topology-trace"></span>

## Reading the path an agent actually took

LangChain4j 1.12.1 added an HTML report for agent topology and execution. A diagram may contain three possible paths even when a particular request took only one. [langchain4j/langchain4j 1.12.1 · 2026-03-05](https://github.com/langchain4j/langchain4j/releases/tag/1.12.1)

### Follow an order with no address

Give a test workflow two exits. A complete order generates a receipt. An order with no address requests a correction. Run each fixture once, save the reports separately and record visited nodes, their order and the returned result. Both reports should identify the same decision point. Only the completed order should have an executed receipt step.

## Sources

- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- [Spring AI Agent · Type-safe agentic foundations](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement/)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)

## Reflection

“Get another number” is a tempting button after a restart. But 42 may already have been assigned, one local write short of appearing in the ledger. Give the same manuscript two numbers and my editor might ask when I plan to turn in the other piece.

## A question to consider

The ledger is unavailable, but the numbering service returns 42 for the original request. In a message to the editor, what can you confirm and what still needs doing? Which button should stay out of reach to avoid a second allocation?
