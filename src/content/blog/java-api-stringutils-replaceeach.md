---
title: "Testing StringUtils.replaceEach with contrasting Java inputs"
description: "Here comes null. Which side of the call gets it? In Apache Commons Lang 3.17.0, StringUtils.replaceEach(\"abc\", new String[]{\"a\", \"b\"}, new String[]{\"b\", \"c\"}) returns bcc and StringUtils.replaceEach(null, new String[]{\"a\"}, new String[]{\"b\"}) returns null."
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceEach(\"abc\", new String[]{\"a\", \"b\"}, new String[]{\"b\", \"c\"}) 得到 bcc，StringUtils.replaceEach(null, new String[]{\"a\"}, new String[]{\"b\"}) 得到 null。"
---

`StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` yields `bcc` and `StringUtils.replaceEach(null, new String[]{"a"}, new String[]{"b"})` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceEach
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
        show(StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"}));
        show(StringUtils.replaceEach(null, new String[]{"a"}, new String[]{"b"}));
        show(StringUtils.replaceEach("abca", new String[]{"a", "b"}, new String[]{"b", "c"}));
    }
}
```

## Read the return values line by line

```text
[bcc]
[null]
[bccb]
```

The final line is an additional experiment. Changing `StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` to `StringUtils.replaceEach("abca", new String[]{"a", "b"}, new String[]{"b", "c"})` gives `bccb`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceEachRepeatedly with contrasting Java inputs](/blog/java-api-stringutils-replaceeachrepeatedly/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.replaceEach("abc", new String[]{"a", "b"}, new String[]{"b", "c"})` returns `"bcc"` of length 3. Compare `StringUtils.replaceEach("", new String[]{"a", "b"}, new String[]{"b", "c"})`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replaceEach` on your own data, which input would need a different downstream action from the case returning `bcc`?
