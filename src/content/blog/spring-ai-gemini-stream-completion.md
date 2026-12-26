---
title: "When a Gemini stream ends after one word in Spring AI"
description: "A Java 17 fixture separates a candidate’s finish reason from stream completion. Exercise an empty response, a disconnect and an output limit."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","Spring AI","Gemini"]
featured: false
draft: false
summaryZh: "用 Java 17 模拟三段回复，分清候选答案的结束原因和网络流结束，并给空流、中断和截断各留一个测试。"
---

A passenger asks which train has arrived. The station chatbot prints `train` and immediately enables the Send button. The server log contains two more pieces, `9` and `arrives`. A UI that closes a message on the first STOP can strand half the sentence in a log.

## A default value can shorten a reply

[Spring AI issue #7450](https://github.com/spring-projects/spring-ai/issues/7450) describes a particular path through the Gemini integration. Intermediate chunks could lack a finish reason. The adapter supplied STOP for the missing value, making each chunk look complete downstream. The [2.1.1 release notes](https://github.com/spring-projects/spring-ai/releases/tag/v2.1.1) list the fix under #7453.

For diagnosis, record the chunk index, the candidate’s finish reason and the subscriber’s final completion or error signal separately. That lets you locate the first component to declare success. Logging lengths in place of message bodies keeps the conversation out of the trace.

## Put the save rule in a small test

Save this as `ReplyCheck.java` and run `java ReplyCheck.java`. The Java 17 fixture models one text candidate. The flag `completed` records normal subscription completion. The strings are fixture values. Map the fields exposed by your SDK when wiring this into an application.

```java
import java.util.List;

public class ReplyCheck {
    record Part(String text, String reason) {}

    static String read(List<Part> parts, boolean completed) {
        var text = new StringBuilder();
        String reason = null;
        for (var p : parts) {
            if (p.text() != null) text.append(p.text());
            if (p.reason() != null) reason = p.reason();
        }
        if (!completed) return "INTERRUPTED";
        if (text.isEmpty()) return "EMPTY";
        if ("STOP".equals(reason)) return "READY " + text;
        return "CHECK " + (reason == null ? "UNKNOWN" : reason);
    }

    public static void main(String[] args) {
        var start = new Part("train ", null);
        var end = new Part("arrives", "STOP");
        System.out.println(read(List.of(start, new Part("9 ", null), end), true));
        System.out.println(read(List.of(start), false));
        System.out.println(read(List.of(), true));
        System.out.println(read(List.of(start, new Part("", "MAX_TOKENS")), true));
        System.out.println(read(List.of(start), true));
    }
}
```

The first line should read `READY train 9 arrives`. The remaining lines are `INTERRUPTED`, `EMPTY`, `CHECK MAX_TOKENS` and `CHECK UNKNOWN`. Deliberately change the first part’s `null` to `"STOP"`. The last line now becomes `READY train `. That case detects the bad default even when the full three-part example happens to display correctly.

## Keep two states in the UI

Append each piece to a draft. On normal completion, check the finish reason before committing the reply to history. If the connection drops, keep the visible prefix and mark it as interrupted. Products with several candidates or tool calls need separate state per candidate and call, including a completeness check for tool arguments. These five cases cover one text stream.

## Reflection

I know enough English to read “train.” I still have no idea which train to meet. Give the first piece a bogus STOP and the very first test still brings in train 9, right on cue.

## A question to consider

A colleague wants to keep only the first of the five output lines. Run the original program and a copy that supplies STOP for the missing reason on the first piece. Keep one extra line to make the difference visible. Show your colleague the two versions of that line.
