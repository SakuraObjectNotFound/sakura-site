---
title: "Testing StringUtils.abbreviateMiddle with contrasting Java inputs"
description: "Take a family photo for the next library upgrade. In Apache Commons Lang 3.17.0, StringUtils.abbreviateMiddle(\"a\", \".\", 1) returns a and StringUtils.abbreviateMiddle(\"abc\", \".\", 3) returns abc."
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "给旧代码留张合影，升级后照着认人。用 Apache Commons Lang 3.17.0 试一次，StringUtils.abbreviateMiddle(\"a\", \".\", 1) 得到 a，StringUtils.abbreviateMiddle(\"abc\", \".\", 3) 得到 abc。"
---

`StringUtils.abbreviateMiddle("a", ".", 1)` yields `a` and `StringUtils.abbreviateMiddle("abc", ".", 3)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.abbreviateMiddle
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.abbreviateMiddle("a", ".", 1));
        show(StringUtils.abbreviateMiddle("abc", ".", 3));
        show(StringUtils.abbreviateMiddle("abcd", ".", 3));
        show(StringUtils.abbreviateMiddle("ax", ".", 1));
    }
}
```

## Read the return values line by line

```text
[a]
[abc]
[a.d]
[ax]
```

The final line is an additional experiment. Changing `StringUtils.abbreviateMiddle("a", ".", 1)` to `StringUtils.abbreviateMiddle("ax", ".", 1)` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceOnce with contrasting Java inputs](/blog/java-api-stringutils-replaceonce/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

I compared `"abc"` from `StringUtils.abbreviateMiddle("abc", ".", 3)` with `"a.d"` from `StringUtils.abbreviateMiddle("abcd", ".", 3)`. Counting from one, the first difference is at position 2. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `StringUtils.abbreviateMiddle` on your own data, which input would need a different downstream action from the case returning `a`?
