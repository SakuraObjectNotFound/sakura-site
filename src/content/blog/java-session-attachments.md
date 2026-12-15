---
title: "Budget attachments in a multimodal session"
description: "Three messages in, the attachments have brought all their luggage. Compute attachment bytes from the manifest before loading images. Reject negative lengths or an over-budget entry. Token accounting remains a separate step."
pubDate: "2026-10-28"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
summaryZh: "聊天没几句，附件已经带着全套行李来了。图片说明和原图可能需要不同的传输预算。先从附件清单计算实际字节数，遇到溢出或负长度就拒绝该清单。模型 token 预算另计。"
---

> Series date 2026-10-28. Written and first posted on 12 December 2026.

Either picture fits the allowance on its own. Both together may exceed the limit for one turn. Subtract each size from the remaining allowance in arrival order so a rejection can identify the first picture that did not fit.

## Run the experiment

Save the example as `SessionAttachments.java` and run `java SessionAttachments.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

```java
import java.util.*;

public class SessionAttachments {
  static boolean fits(List<Long> bytes, long cap) {
    if (cap < 0) return false;
    for (long n : bytes) {
      if (n < 0 || n > cap) return false;
      cap -= n;
    }
    return true;
  }

  public static void main(String[] args) {
    var actual1 = fits(List.of(4L, 6L), 10);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fits(List.of(8L, 5L), 10);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## Interpret the results

```text
true
false
```

Subtracting each length from capacity avoids overflowing a running total. Eight followed by five fails on the second entry.

## The upload fits, but will the expanded data fit?

Two attachments take four units each in transit and nine each after decoding. The gateway allows ten and the processor has sixteen. Try a pair near the integer limit to test the temptation to sum first.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var wire = List.of(4L, 4L);
var decoded = List.of(9L, 9L);
System.out.println(fits(wire, 10));
System.out.println(fits(decoded, 16));
var huge = List.of(Long.MAX_VALUE, 1L);
long total = huge.get(0) + huge.get(1);
System.out.println((total <= 16) + " " + fits(huge, 16));
```

**Additional output**

```text
true
false
true false
```

Eight units fit the upload allowance. Eighteen exceed the processing allowance. Adding the final pair wraps the signed long into a negative value that passes a naive comparison with sixteen. The original function subtracts only amounts already known to fit.

Track transfer bytes, decoded pixels or bytes, and concurrent attachment count separately. When the final size is unknown, count as data arrives and stop at the processing limit.

## Dated sources

- [Trim chat history by complete turns](/blog/java-session-turn-window/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## Reflection

Give one attachment a negative size. Naive addition increases the apparent allowance. Surface the metadata error before fetching the attachment.

## A question to consider

Which limits need compressed sizes and which need expanded sizes?
