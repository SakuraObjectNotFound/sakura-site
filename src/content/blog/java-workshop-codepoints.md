---
title: "Counting supplementary characters in Java"
description: "How many characters in a single emoji? Ask Java which ruler it brought. A teacup in a display name occupies two UTF-16 units. Pick the unit before validating the name."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "一个表情算几个字符？先问问 Java 拿的哪把尺。昵称里的茶杯会占用两个 UTF-16 单元，校验时需要先选定长度单位。"
---

Archive date 2026-12-08. First published on 2026-12-12.

A teacup in a display name occupies two UTF-16 units. Pick the unit before validating the name.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"茶","🍵","A🍵"}) {
            System.out.println(s.codePointCount(0,s.length()));
        }
    }
}
```

## Check the output

```text
1
1
2
```

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Trailing zeros in monetary map keys](/blog/java-workshop-money-key/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

A code point can still be part of a composite glyph. Visual length needs a separate definition.

## A question to consider

Join an e to a combining acute accent. How many letters do you see and how many code points does the program count?
