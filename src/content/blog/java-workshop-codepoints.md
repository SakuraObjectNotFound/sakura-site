---
title: "Counting supplementary characters in Java"
description: "How many characters in a single emoji? Ask Java which ruler it brought. A teacup in a display name occupies two UTF-16 units. Pick the unit before validating the name."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-15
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

## How many times should Backspace fire?

I put a cup, an accented letter and a hand with a skin tone into a search box. A one-code-point avatar would lose part of the last two. These inputs let me measure three different lengths at once.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var cluster = java.util.regex.Pattern.compile("\\X");
for (String s : new String[]{"🍵", "e\u0301", "👍🏽", "ab"}) {
    int points = s.codePointCount(0, s.length());
    long groups = cluster.matcher(s).results().count();
    System.out.println(s.length() + " " + points + " " + groups);
}
```

**Additional output**

```text
2 1 1
2 2 1
4 2 1
2 2 2
```

The columns count UTF-16 units, code points and extended grapheme clusters. The accent attaches to a letter and the skin tone modifies a gesture. Both examples have two code points but each matches one cluster. Two ordinary letters provide the control.

For the avatar I cut at the end of the first match and check encoded bytes separately at upload. A grapheme boundary is a useful editing convention. Pixel width still depends on layout in the chosen font.

## Sources and further reading

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Trim a tool summary at a Unicode code-point boundary](/blog/java-tool-truncate/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Trailing zeros in monetary map keys](/blog/java-workshop-money-key/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

A code point can still be part of a composite glyph. Visual length needs a separate definition.

## A question to consider

Join an e to a combining acute accent. How many letters do you see and how many code points does the program count?
