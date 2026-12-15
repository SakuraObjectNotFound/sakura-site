---
title: "Budgeting UTF-8 messages in bytes"
description: "The message passed the character count and failed the UTF-8 weigh-in. The queue enforces a byte limit while the editor counts each Chinese character as one unit."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Decoding an insertion point from binary search](/blog/java-workshop-binary-search/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

These lengths measure transport cost. A truncation rule also has to preserve complete code points.

## A question to consider

A field allows six UTF-8 bytes. Will the example’s Chinese character fit alongside the teacup emoji?
