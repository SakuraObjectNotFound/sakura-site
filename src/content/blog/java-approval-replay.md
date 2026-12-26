---
title: "Two tabs, one refund and a stale approval"
description: "Trace concurrent confirmation and recovery with order IDs, amounts, versions and expiry times."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Chat Sessions"]
draft: false
summaryZh: "用订单、金额、版本号与有效期复盘并发确认和中断恢复。"
---

Both tabs load revision seven. The left confirms 500 cents and the right changes the amount to 800. Submit from the left tab first. Reset the data, then submit from the right tab first. Only one write based on revision seven should succeed per timeline. Record the business outcome separately from approval state, especially when the response goes missing after a write.

Use the refund ID to group competing edits and an operation ID to group retries of one confirmation. A retry needs a way to retrieve the recorded outcome even after the refund version changes. Two tabs sending different operation IDs still have to pass the version check on the same refund.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). To try the double click first, skip to “What happens on the second click?” and run `java SessionApproval.java` in `java-session-approval`. This simulates the confirmation record only. To work through the exercises in order, open `java-session-branch`, run `java SessionBranch.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-session-branch"></span>

## Where does the old reply go after an edit?

A user selects a city, asks about transit and then asks for a fare. Now edit the transit turn into a walking request. Start a branch from the same city and check which later turns survive.

```java
import java.util.*;

public class SessionBranch {
  static List<String> prefix(List<String> turns, int editedIndex) {
    return List.copyOf(turns.subList(0, editedIndex));
  }

  public static void main(String[] args) {
    var actual1 = prefix(List.of("a", "b", "c"), 1);
    if (!Objects.equals(actual1, List.of("a"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = prefix(List.of("a"), 0);
    if (!Objects.equals(actual2, List.of())) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var history = new ArrayList<>(List.of("city","bus","fare"));
    var fork = new ArrayList<>(prefix(history, 1));
    fork.add("walk");
    System.out.println(history);
    System.out.println(fork);
    history.remove(2);
    System.out.println(fork);
    System.out.println(prefix(history, 0));
  }
}
```

```text
[a]
[]
[city, bus, fare]
[city, walk]
[city, walk]
[]
```

Index one is being replaced, leaving only index zero in the prefix. Carrying over the fare would make walking require a ticket. Removing the old branch's final turn leaves the new branch intact. Editing the first turn gives an empty prefix.

Strings are immutable here. For messages with mutable attachment lists, copy nested state or reference immutable revisions. Rewind summaries to the fork too, or the discarded route can reappear in context.

Complete example · `java-session-branch/SessionBranch.java`

<span id="case-java-session-approval"></span>

## What happens on the second click?

A preview shows order O17 and 500 cents. The interface hesitates after confirmation and the user clicks again. The arguments match on both attempts. Simulate the confirmation state locally. Leave external tools disconnected.

```java
long deadline = 30;
var used = new HashSet<String>();
for (long now : new long[]{29,29,30}) {
    boolean same = matches("O17", 500);
    boolean fresh = now < deadline;
    boolean first = same && fresh && used.add("preview-7");
    System.out.println(same + " " + fresh + " " + first);
}
```

**Output**

```text
true true true
true true false
true false false
```

The arguments match throughout. The second click is still timely but the preview ID has been recorded, so the third column flips. The final click hits the exclusive deadline. Argument equality, freshness and prior use answer separate questions.

The set models sequential execution in one process. A service must verify actor and operation and record state atomically. If a timeout leaves the outcome unknown, check the original request before responding.

Complete example · `java-session-approval/SessionApproval.java`

<span id="case-java-session-expiry"></span>

## Valid at the start and expired at delivery

A temporary memory expires at second 100. A request arrives at 98, generation starts at 99 and delivery is ready at 101. Compare a policy evaluated only on entry with one that checks again before delivery.

```java
long expires = 100, arrival = 98;
boolean admitted = live(expires, arrival);
for (long event : new long[]{99,100,101}) {
    boolean deliver = admitted && live(expires, event);
    System.out.println(event + " " + admitted + " " + deliver);
}
```

**Output**

```text
99 true true
100 true false
101 true false
```

The second column carries the entry decision forward. The third rechecks each event and closes at exactly second 100. When expiry limits disclosure, an initial read check leaves queueing and generation time unaccounted for.

Specify whether expiry controls reading, display or both. For continuous validity consider streaming, since delivered fragments cannot be recalled. Inject event times into tests to avoid waiting in real time.

Complete example · `java-session-expiry/SessionExpiry.java`

<span id="case-java-session-optimistic"></span>

## Can a stale reply be retried with a fresh revision?

Both tabs read revision seven. A changes the destination city while B prepares a delivery estimate for the old city. Let A save first, then retry B's stale answer after refreshing only its revision.

```java
var revision = new AtomicInteger(7);
int a = revision.get(), b = revision.get();
System.out.println(append(revision, a));
System.out.println(append(revision, b));
int refreshed = revision.get();
System.out.println(refreshed + " " + append(revision, refreshed));
System.out.println(revision.get());
```

**Output**

```text
true
false
8 true
9
```

The first write advances to eight. The second expects seven and fails. Refreshing lets B write revision nine even though its estimate may still describe the old city. Revision comparison detects intervening edits but cannot judge answer relevance.

After a conflict, read intervening turns and recheck the city, item and question behind the reply. Recompute or branch on changed dependencies. Persist the message and revision increment together.

Complete example · `java-session-optimistic/SessionOptimistic.java`

<span id="case-java-session-resume"></span>

## How long should a reconnect wait?

A reconnect finds a stored running state. One heartbeat is fresh and another is twenty seconds old. Add a sample observation window and see when the client should ask for progress.

```java
long now = 120, grace = 15;
for (String status : List.of("running", "complete", "failed")) {
    for (long last : new long[]{118,100}) {
        String action = resume(status);
        if (action.equals("attach") && now - last > grace) action = "inspect";
        System.out.println(status + " " + (now - last) + " " + action);
    }
}
```

**Output**

```text
running 2 attach
running 20 inspect
complete 2 replay
complete 20 replay
failed 2 show-error
failed 20 show-error
```

Only a stale heartbeat on a running turn triggers inspection. Completed turns can be replayed and failed turns have an explicit outcome. Twenty seconds of silence could reflect a paused connection or slow work. Regenerating on silence alone can leave two competing replies.

Use the turn ID to check the last event, job state and saved terminal marker. Choose the observation window from heartbeat cadence and delays. Fifteen seconds simply separates these two cases.

Complete example · `java-session-resume/SessionResume.java`

## Sources

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)

## Reflection

Disabling out the button on the left still lets someone change the amount to 800 cents on the right. If the first confirmation gets no response, I’d look up the operation ID. If the 500-cent confirmation is already on record, what the page owes me is a receipt.

## A question to consider

You approve a refund, wait through a long spinner and land back on the same screen. What record would help you decide whether to press the button again?
