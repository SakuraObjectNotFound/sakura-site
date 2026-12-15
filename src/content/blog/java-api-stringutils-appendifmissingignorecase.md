---
title: "Testing StringUtils.appendIfMissingIgnoreCase with contrasting Java inputs"
description: "Give null a rehearsal before it turns up in production. In Apache Commons Lang 3.17.0, StringUtils.appendIfMissingIgnoreCase(\"\", \"xyz\") returns xyz and StringUtils.appendIfMissingIgnoreCase(\"abc\", null) returns abc."
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，StringUtils.appendIfMissingIgnoreCase(\"\", \"xyz\") 得到 xyz，StringUtils.appendIfMissingIgnoreCase(\"abc\", null) 得到 abc。"
---

`StringUtils.appendIfMissingIgnoreCase("", "xyz")` yields `xyz` and `StringUtils.appendIfMissingIgnoreCase("abc", null)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.appendIfMissingIgnoreCase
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
        show(StringUtils.appendIfMissingIgnoreCase("", "xyz"));
        show(StringUtils.appendIfMissingIgnoreCase("abc", null));
        show(StringUtils.appendIfMissingIgnoreCase("abc", "xyz"));
        show(StringUtils.appendIfMissingIgnoreCase("x", "xyz"));
    }
}
```

## Read the return values line by line

```text
[xyz]
[abc]
[abcxyz]
[xxyz]
```

The final line is an additional experiment. Changing `StringUtils.appendIfMissingIgnoreCase("", "xyz")` to `StringUtils.appendIfMissingIgnoreCase("x", "xyz")` gives `xxyz`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.lastIndexOfIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-lastindexofignorecase/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`StringUtils.appendIfMissingIgnoreCase("", "xyz")` returns `"xyz"` of length 3. Compare `StringUtils.appendIfMissingIgnoreCase("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.appendIfMissingIgnoreCase` on your own data, which input would need a different downstream action from the case returning `xyz`?
