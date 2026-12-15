---
title: "Counting lines in a multiline note"
description: "Those blank lines at the end of a note are excellent at hiding. Editors can append a newline when saving. Check the boundary before charging an import by line count."
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Lowercasing protocol keys with a fixed locale](/blog/java-workshop-locale-key/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Counting the final cursor position as a record inflates the import preview.

## A question to consider

Replace each line feed with a carriage return and line feed. Does the second example produce a different line count?
