---
title: "Testing WordUtils.containsAllWords with contrasting Java inputs"
description: "In Apache Commons Text 1.13.0, WordUtils.containsAllWords(\"\", \"\") returns false and WordUtils.containsAllWords(\"ab x\", \"ab\", \"x\") returns true. Those empty quotes are doing real work."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "用 Apache Commons Text 1.13.0 试一次，WordUtils.containsAllWords(\"\", \"\") 得到 false，WordUtils.containsAllWords(\"ab x\", \"ab\", \"x\") 得到 true。别把那对空引号当成排版失误。"
---

`WordUtils.containsAllWords("", "")` yields `false` and `WordUtils.containsAllWords("ab x", "ab", "x")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.containsAllWords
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

The final line is an additional experiment. Changing `WordUtils.containsAllWords("", "")` to `WordUtils.containsAllWords("x", "")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.capitalizeFully with contrasting Java inputs](/blog/java-api-wordutils-capitalizefully/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `WordUtils.containsAllWords("ab x", "ab", "x")` takes the branch and `WordUtils.containsAllWords("a,b", "")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `WordUtils.containsAllWords` on your own data, which input would need a different downstream action from the case returning `false`?
