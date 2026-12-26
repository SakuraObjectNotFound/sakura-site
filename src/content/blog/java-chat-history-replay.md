---
title: "Reconstructing a missing turn in a chat history"
description: "Rebuild a question with attachments from roles, ordered parts and summary boundaries."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Chat Sessions", "AI News", "langchain4j"]
draft: false
summaryZh: "沿着消息角色、部件顺序和摘要边界，重建一次带附件的提问。"
---
A customer says, “Quote the price on the right.” The picture is right there in message 5, yet the history sent to the model contains only text. Should you ask for a new upload or check the summary first?

Lay out four slips of paper. The old summary covers messages 1 through 3. Here’s what comes next.

| Message | Original content |
| --- | --- |
| 4 | Estimate only |
| 5 | A picture with one price on each side |
| 6 | The old price is on the left. Quote the one on the right. |
| 7 | Include shipping too. |

The model gets its history in two parts. Earlier messages go into a summary. Later ones keep their original wording and attachments. Beside the summary we record the last message it covers. Reading resumes with the next number.

This time the summarizer gets only 4 and 6. The picture in 5 arrives late. Turn slip 5 face down and write 6 by the summary. Turn the slip back over, then follow the rule and read forward from 6. The picture is still on the table and the model never sees it.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-session-summary-range`, run `java SessionSummaryRange.java` and compare the result with `expected.txt`. For the exercise on source links, run `java SessionRoles.java` in `java-session-roles`. The six sections with source paths have runnable examples in the archive. To reproduce the two simultaneous opening messages, use your own session store and two writers.

<span id="case-java-session-summary-range"></span>

## A summary through six that skipped five

`available` holds the two messages that arrived in time for the summary. By the time we prepare the model input, `complete` has all four. `suffix` takes only messages after a given number. Try the highest number seen, then the last number reached without a gap.

```java
var available = List.of(4, 6);
var complete = List.of(4, 5, 6, 7);
int through = 3;
for (int n : available) {
    if (n != through + 1) break;
    through = n;
}
System.out.println(suffix(Collections.max(available), complete));
System.out.println(through + " " + suffix(through, complete));
```

**Lines 3–4 of the full output**

```text
[7]
4 [5, 6, 7]
```

The first line, `[7]`, shows the raw messages sent after the summary. Message 5 never made it into the summary and the original picture didn’t go along either. Stopping at 4 in the second line costs one more read of message 6. Check that the summary actually says “estimate only”. If 5 appears in the list but the picture won’t open, check the attachment itself.

Summarize only the continuous range and save its text and endpoint together. If earlier messages can change, include a source revision so a late summary cannot supersede newer edits.

Complete example · `java-session-summary-range/SessionSummaryRange.java`

<span id="case-java-session-sequence"></span>

## A sequence alarm can mean a duplicate or a gap

The client has displayed event ten. On reconnect the server sometimes resends ten and sometimes jumps to twelve. Both violate strict sequencing. Which stream can still be displayed safely after removing confirmed repeats?

```java
for (var stream : List.of(List.of(10,11,12), List.of(12,13), List.of(11,11,12))) {
    int last = 10;
    for (int n : stream) {
        if (n <= last) continue;
        if (n != last + 1) break;
        last = n;
    }
    System.out.println(gap(10, stream) + " " + last);
}
```

**Lines 3–5 of the full output**

```text
11 12
11 10
12 12
```

The first column shows the number expected at the first mismatch. The second shows how far we can display after skipping repeats. In `10,11,12` we expect 11, skip the repeated 10 and get through 12. In `12,13` we also expect 11, but it never comes, so we stop at 10. In `11,11,12` we’re already waiting for 12 when the second 11 arrives.

Skip repeats only within a turn whose IDs guarantee identical payloads. Fetch a snapshot on conflicting contents. For a real gap, keep the continuous prefix visible and buffer later events until recovery.

Complete example · `java-session-sequence/SessionSequence.java`

<span id="case-java-session-part-order"></span>

## When the second image fails to load

A message shows an original, a detail view and a request to compare them. An error for the second image arrives before the first image loads. Keep resource state and content order separate.

```java
var parts = List.of("Original ", "img:a", " Detail ", "img:b", " Compare.");
var state = new LinkedHashMap<String,String>();
state.put("img:b", "[detail unavailable]");
state.put("img:a", "[original ready]");
System.out.println(render(parts));
System.out.println(render(parts.stream().map(p -> state.getOrDefault(p, p)).toList()));
```

**Lines 3–4 of the full output**

```text
Original [image] Detail [image] Compare.
Original [original ready] Detail [detail unavailable] Compare.
```

The first line preserves both slots but leaves the failure unidentified. The second walks the message in source order and looks up each resource. Even though b finishes first, the original stays beside its caption and the reader can identify the missing detail.

Update just the failed slot on retry and keep a readable description. When a resource appears twice, share its loading state while keeping a separate caption for each occurrence.

Complete example · `java-session-part-order/SessionPartOrder.java`

<span id="case-java-session-turn-window"></span>

## A three-turn window with room for one

The window asks for three recent turns with ten units reserved for history. Their costs are two, nine and three. Keep a contiguous suffix, then replace the last turn with a very long attachment summary.

```java
var turns = List.of("first", "middle", "last");
for (int[] costs : new int[][]{{2,9,3}, {2,9,11}, {2,7,3}}) {
    int left = 10, keep = 0;
    for (int j = costs.length - 1; j >= 0 && costs[j] <= left; j--) {
        left -= costs[j];
        keep++;
    }
    System.out.println(tail(turns, keep) + " " + left);
}
```

**Lines 3–5 of the full output**

```text
[last] 7
[] 10
[middle, last] 0
```

Seven units remain in the first case. The earliest turn fits, but skipping the middle could lose the subject of the final turn. An empty list in the second case signals a decision for the caller. The last case fits two turns exactly.

Reserve space separately for the current question. For an oversized prior turn, keep the necessary conclusions and sources and recount the request. Ask for a narrower attachment or question if it still exceeds the limit.

Complete example · `java-session-turn-window/SessionTurnWindow.java`

<span id="case-java-session-roles"></span>

## A public source link without a debug transcript

One lookup produces a question, a debug line, a tool result and an answer. Readers want a public source they can inspect. Associate a public reference with the answer and see which records survive rendering.

```java
import java.util.*;

public class SessionRoles {
  static String visible(String kind, String body) {
    return Set.of("user.text", "assistant.text").contains(kind) ? body : "";
  }

  public static void main(String[] args) {
    var actual1 = visible("assistant.text", "Done");
    if (!Objects.equals(actual1, "Done")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = visible("tool.debug", "details");
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    record Event(String id, String kind, String text) {}
    var source = Map.of("m4", "guide-2");
    for (var e : List.of(new Event("m1","user.text","When?"),
                         new Event("m2","tool.debug","trace"),
                         new Event("m3","tool.result","raw row"),
                         new Event("m4","assistant.text","Friday"))) {
        String body = visible(e.kind(), e.text());
        if (body.isEmpty()) continue;
        String ref = source.get(e.id());
        System.out.println(body + (ref == null ? "" : " [" + ref + "]"));
    }
  }
}
```

```text
Done

When?
Friday [guide-2]
```

The middle events leave the rendering path before references are attached. The fourth looks up a public guide by its own message ID. Another tool call inserted in the middle would shift array positions while leaving that association intact.

Filter the source table for the reader as well. Reuse the public view for transcript exports and test with a debug event between visible messages to check that the export matches the page.

Complete example · `java-session-roles/SessionRoles.java`

<span id="case-java-session-attachments"></span>

## The upload fits, but will the expanded data fit?

Two attachments take four units each in transit and nine each after decoding. The gateway allows ten and the processor has sixteen. Try a pair near the integer limit to test the temptation to sum first.

```java
var wire = List.of(4L, 4L);
var decoded = List.of(9L, 9L);
System.out.println(fits(wire, 10));
System.out.println(fits(decoded, 16));
var huge = List.of(Long.MAX_VALUE, 1L);
long total = huge.get(0) + huge.get(1);
System.out.println((total <= 16) + " " + fits(huge, 16));
```

**Lines 3–5 of the full output**

```text
true
false
true false
```

Eight units fit the upload allowance. Eighteen exceed the processing allowance. Adding the final pair wraps the signed long into a negative value that passes a naive comparison with sixteen. The original function subtracts only amounts already known to fit.

Track transfer bytes, decoded pixels or bytes, and concurrent attachment count separately. When the final size is unknown, count as data arrives and stop at the processing limit.

Complete example · `java-session-attachments/SessionAttachments.java`

<span id="case-release-lab-chat-memory-first-turn"></span>

## Two first messages for one chat memory

LangChain4j 1.15.1 includes a concurrency fix in ChatMemoryService.getOrCreateChatMemory. The first two messages in a conversation can arrive at the same time. [langchain4j/langchain4j 1.15.1 · 2026-05-28](https://github.com/langchain4j/langchain4j/releases/tag/1.15.1)

### Two first messages arriving together

Use an empty test store, one conversation identifier and a counter in the memory factory. Release two waiting tasks from the same starting signal and have both request that identifier. Record the identifier and instance the factory creates. Repeat with separate identifiers as a control. Establish the creation behaviour first. Ordering concurrent message writes needs a separate test and an explicit application contract.

## Sources

- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)
- [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)

## Reflection

“Use the price on the right” without the picture is about as helpful as a note saying “Meet me at the usual place.” Even with the picture back I’d turn over one more slip. Leave out “estimate only” from message 4 and I might find myself signing a contract at that meeting.

## A question to consider

The summary ends at message 4. The raw messages arrive in the order 5, 5, 6, 7. Both copies of 5 are deliveries of the same image message. Which slip can you set aside? What wording in the summary limits what the assistant can do with the quote?
