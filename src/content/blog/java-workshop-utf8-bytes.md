---
title: "Why a short Java string can exceed a UTF-8 byte limit"
description: "The message passed the character count and failed the UTF-8 weigh-in. The queue enforces a byte limit while the editor counts each Chinese character as one unit."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: "2026-12-15"
tags: ["Deep dives", "Java", "JDK 17"]
featured: false
draft: false
summaryZh: "字符数刚刚好，UTF-8 称重时却超标了。消息队列按字节限长，界面的字符计数却把汉字记作一个单位。"
---

Archive date 2026-10-11. First published on 2026-12-12.

The queue enforces a byte limit while the editor counts each Chinese character as one unit.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"ab","中","🍵"}) {
            System.out.println(s.getBytes(StandardCharsets.UTF_8).length);
        }
    }
}
```

## Check the output

```text
2
3
4
```

## Three counters for one cup of tea

Set the limit to six bytes and type “中🍵”. Imagine an interface check that accepts a string when its length is at most six. Java’s `String.length()` reports 3 here. `codePointCount` across the string reports 2. UTF-8 needs 7 bytes. All three counters have measured what they promised.

I specify the boundary before documenting a field. A nickname editor may care about visible characters, Java indexes run through UTF-16 code units, and the message writer cares about bytes. Even a single visible character can contain several code points. The letter e followed by a combining acute accent normally looks like one character. A precomposed é does too. They require three and two UTF-8 bytes respectively.

## Choose the weighing station

This site’s assistant packs a question, evidence and instructions into a list of messages. Its byte check measures that list after JSON serialisation. Checking the question alone misses instructions and evidence. If a provider limits the entire HTTP body, count the model name and other parameters as well.

Save the next experiment as `Wire.java` and run `java Wire.java` with JDK 17. Fixed literals make it possible to account for every byte. Use a JSON library for real input.

```java
import java.nio.charset.StandardCharsets;

class Wire {
    public static void main(String[] args) {
        String text = "中🍵";
        String json = "{\"m\":\"中🍵\"}";
        String escaped = "{\"m\":\"\\u4e2d\\ud83c\\udf75\"}";
        System.out.println(text.length());
        System.out.println(text.codePointCount(0, text.length()));
        for (String value : new String[]{text, json, escaped}) {
            System.out.println(value.getBytes(StandardCharsets.UTF_8).length);
        }
    }
}
```

The results are 3, 2, 7, 15 and 26. The small JSON envelope costs eight ASCII bytes. The last string represents the Chinese character with one six-byte escape and the teacup with two. Both documents decode to the same text. Their wire sizes differ by eleven bytes. A round-trip test that compares only decoded fields would happily pass both.

## What can you afford to lose?

For a reader’s comment I would refuse the oversized submission, keep the draft and show both the byte count and the limit. Silently cutting the last word could remove a negation. A retrieval preview usually has a different contract. Reserve space for its title, attribution and ellipsis. Shorten the candidate at a complete text boundary, serialise again and measure.

Cutting the final JSON byte array can split a multibyte character or discard the closing quote and brace. Code point boundaries protect supplementary characters but can still separate a combining accent. Preserving a reader’s notion of a character takes grapheme cluster segmentation. Test the target strings against the Unicode support of the runtime you actually ship.

Ask a second question at the broker. Does its limit include the key, headers, batch framing or a compressed size? If producer and server measure different objects, even a byte-perfect unit test can fail at the boundary.

## A regression test for the next maintainer

I keep three families of input. One fits exactly, one adds one ASCII byte, and the third looks identical with a different Unicode representation. Run each through the actual serialiser configuration. Check and send the very same byte array. A library upgrade that enables non-ASCII escaping can then tell you exactly which message gained weight before it leaves the build.

[Java 17 String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html) · [Unicode segmentation](https://www.unicode.org/reports/tr29/) · [JSON strings](https://www.rfc-editor.org/rfc/rfc8259.html) · [Combining accents in search](/blog/java-workshop-nfc/)

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Decoding an insertion point from binary search](/blog/java-workshop-binary-search/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

These lengths measure transport cost. A truncation rule also has to preserve complete code points.

## A question to consider

A field allows six UTF-8 bytes. Will the example’s Chinese character fit alongside the teacup emoji?
