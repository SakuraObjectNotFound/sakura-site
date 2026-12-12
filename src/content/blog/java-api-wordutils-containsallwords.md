---
title: "Testing WordUtils.containsAllWords with contrasting Java inputs"
description: "Trace WordUtils.containsAllWords in Apache Commons Text 1.13.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 的 WordUtils.containsAllWords 检查多个完整单词。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-12-03. First published on 2026-12-12.

Start with two calls. `WordUtils.containsAllWords("", "")` yields `false` and `WordUtils.containsAllWords("ab x", "ab", "x")` yields `true`. Keep the pair together when checking a library upgrade.

## Run WordUtils.containsAllWords
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.containsAllWords("", ""));
        show(WordUtils.containsAllWords("ab x", "ab", "x"));
        show(WordUtils.containsAllWords(null, (String) null));
        show(WordUtils.containsAllWords("x", ""));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `WordUtils.containsAllWords("", "")` to `WordUtils.containsAllWords("x", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.capitalizeFully with contrasting Java inputs](/blog/java-api-wordutils-capitalizefully/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `false`?
