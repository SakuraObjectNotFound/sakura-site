---
title: "Counting lines in a multiline note"
description: "Those blank lines at the end of a note are excellent at hiding. Editors can append a newline when saving. Check the boundary before charging an import by line count."
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "备注最后敲了几次回车，肉眼说了可不算。编辑器保存时可能带上结尾换行，导入器按行数收费前要核对边界。"
---

Archive date 2026-04-21. First published on 2026-12-12.

Editors can append a newline when saving. Check the boundary before charging an import by line count.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a\n","a\n\n",""}) {
            System.out.println(s.lines().count());
        }
    }
}
```

## Check the output

```text
1
2
0
```

## Does the last Return add a note?

An editor sees three rows in a text box but the preview renders two. I marked empty positions with brackets and counted logical lines alongside the slots left by splitting on separators.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"x\r\n", "x\r\n\r\n", "", "\n"}) {
    String marked = s.lines().map(x -> "[" + x + "]")
        .collect(java.util.stream.Collectors.joining());
    System.out.println(s.lines().count() + "/" + s.split("\\R", -1).length
        + " <" + marked + ">");
}
```

**Additional output**

```text
1/2 <[x]>
2/3 <[x][]>
0/1 <>
1/2 <[]>
```

The second CRLF terminates an empty line. The cursor position ready for the next keystroke contributes no further logical line. Empty input makes the distinction stark. The line stream has zero elements while splitting with trailing empties retains a slot.

I use logical lines for the preview and preserve original separators for export. Add separate fixtures for Unicode line separators if the product accepts them. The regular expression recognizes more line breaks than the line stream.

## Sources and further reading

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Preserving the final empty field in a delimited row](/blog/java-workshop-csv-tail/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Lowercasing protocol keys with a fixed locale](/blog/java-workshop-locale-key/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Counting the final cursor position as a record inflates the import preview.

## A question to consider

Replace each line feed with a carriage return and line feed. Does the second example produce a different line count?
