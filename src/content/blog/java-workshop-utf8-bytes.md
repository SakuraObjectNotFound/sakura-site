---
title: "Why a short Java string can exceed a UTF-8 byte limit"
description: "The queue enforces a byte limit while the editor counts each Chinese character as one unit."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["Deep dives", "Java", "JDK 17"]
featured: false
draft: false
summaryZh: "消息队列按字节限长，界面的字符计数却把汉字记作一个单位。"
---

The editor accepts one more character, 茶, but the message has only two bytes left. In UTF-8 that character requires three.

## Weigh three strings separately

Save the code as `Demo.java` in UTF-8 in a new folder. Open a terminal there, check for JDK 17 with `java -version` and run `java "-Dfile.encoding=UTF-8" Demo.java`. Expect 2, 3 and 4 on separate lines. Two sixes at the end can mean the compiler read the Chinese character and the emoji with the wrong encoding.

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

**Output**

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

Save the next experiment as `Wire.java` and run `java "-Dfile.encoding=UTF-8" Wire.java` with JDK 17. Fixed literals make it possible to account for every byte. Use a JSON library for real input.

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

[Java 17 String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html) · [Unicode segmentation](https://www.unicode.org/reports/tr29/) · [JSON strings](https://www.rfc-editor.org/rfc/rfc8259.html) · [Combining accents in search](/blog/java-text-import/#case-java-workshop-nfc)

## Sources and further reading
- [Decoding an insertion point from binary search](/blog/java-lookup-boundaries/#case-java-workshop-binary-search)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I can type 茶, but I can’t send it. With two bytes left, “one byte short” would be fair enough. Instead the box promises me one more character. I’ve carried that cup of tea all the way to Send and now I have to carry it back.

## A question to consider

The whole JSON message has a budget of 12 UTF-8 bytes. Use the same eight-byte empty wrapper as in the example. The text contains only 茶. Which fits, the literal character or its six-byte JSON escape? If both decode to the same text, why can’t we wait until after parsing to check the limit?
