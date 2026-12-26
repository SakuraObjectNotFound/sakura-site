---
title: "Reassembling two interleaved tool calls in Java"
description: "Replay four argument fragments and isolate three failures involving mixed calls, premature parsing and an unfinished stream."
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","Spring AI","Streaming"]
featured: false
draft: false
summaryZh: "重放四个按顺序到达的参数片段，分别找出串线、提前解析和结尾丢失三种错误。"
---

A weather assistant is looking up New York and setting a two-day range. Halfway through the city name, the server starts sending the second call. A JSON parser rejects the first fragment on its own. A single buffer for both calls produces a request that nobody sent.

[Spring AI 2.1.0-RC2](https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0-RC2) lists streaming tool argument deltas. The [2.0.2 notes](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2) also discuss malformed JSON in tool arguments. This exercise isolates the receiver with a small event format of our own.

## Keep two scratchpads

Draw two boxes labelled 0 and 1. Copy each fragment into its box, keeping the space after New. By row three, box 1 holds the complete `{"days":2}`. Box 0 is still missing half a place name. The program prints the contents of each box as soon as its arguments are complete.

| Slot | Fragment | Arguments complete |
| --- | --- | --- |
| 0 | `{"city":"New ` | No |
| 1 | `{"days":` | No |
| 1 | `2}` | Yes |
| 0 | `York"}` | Yes |

Save as `ArgumentTape.java` and run `java ArgumentTape.java` with JDK 17.

```java
import java.util.*;

public class ArgumentTape {
    record Part(int slot, String text, boolean last) {}
    public static void main(String[] args) {
        var input = List.of(
            new Part(0, "{\"city\":\"New ", false),
            new Part(1, "{\"days\":", false),
            new Part(1, "2}", true),
            new Part(0, "York\"}", true));
        var pending = new HashMap<Integer,StringBuilder>();
        var done = new HashSet<Integer>();
        for (var p : input) {
            if (done.contains(p.slot())) throw new IllegalStateException("late");
            var buf = pending.computeIfAbsent(p.slot(), k -> new StringBuilder());
            buf.append(p.text());
            if (p.last()) {
                done.add(p.slot());
                System.out.println(p.slot() + " " + pending.remove(p.slot()));
            }
        }
        if (!pending.isEmpty()) throw new IllegalStateException("incomplete");
    }
}
```

The output starts with `1 {"days":2}` and ends with `0 {"city":"New York"}`. Calling `trim()` on each piece changes the city to NewYork. That still parses, so compare the field value in your test.

## Break the replay twice

Drop the last fragment. Expect `incomplete` when the stream ends. Restore it and append one more fragment for slot 1. Expect `late`. These checks distinguish a truncated stream from an event arriving after completion.

Check the actual event protocol before wiring this up. A slot here is unique within a single response. The adapter sets `last` when it sees a completion event. With concurrent responses, include the response ID in the key. Bound each buffer, parse the finished arguments and validate the fields before deciding whether to execute the tool.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `ArgumentTape.java`

## Reflection

The space after New is easy to miss at the end of a fragment. Drop it and New York becomes NewYork. Even with separate slots for each call, I’d keep the raw fragments and their lengths in the test to catch an overzealous trim.

## A question to consider

The connection drops as soon as the four fragments have been assembled. Do the fragments alone tell you whether the weather tool ran? What would you look for on the tool’s side?
