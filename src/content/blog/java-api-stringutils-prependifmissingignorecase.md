---
title: "Testing StringUtils.prependIfMissingIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.prependIfMissingIgnoreCase(\"\", \"xyz\") returns xyz and StringUtils.prependIfMissingIgnoreCase(\"abc\", null) returns abc. Save a seat for null at the test table."
pubDate: 2026-11-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.prependIfMissingIgnoreCase(\"\", \"xyz\") 得到 xyz，StringUtils.prependIfMissingIgnoreCase(\"abc\", null) 得到 abc。null 也来参加测试了，给它留个座。"
---

`StringUtils.prependIfMissingIgnoreCase("", "xyz")` yields `xyz` and `StringUtils.prependIfMissingIgnoreCase("abc", null)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.prependIfMissingIgnoreCase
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
        show(StringUtils.prependIfMissingIgnoreCase("", "xyz"));
        show(StringUtils.prependIfMissingIgnoreCase("abc", null));
        show(StringUtils.prependIfMissingIgnoreCase("abc", "xyz"));
        show(StringUtils.prependIfMissingIgnoreCase("x", "xyz"));
    }
}
```

## Read the return values line by line

```text
[xyz]
[abc]
[xyzabc]
[xyzx]
```

The final line is an additional experiment. Changing `StringUtils.prependIfMissingIgnoreCase("", "xyz")` to `StringUtils.prependIfMissingIgnoreCase("x", "xyz")` gives `xyzx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAllEmpty with contrasting Java inputs](/blog/java-api-stringutils-isallempty/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`StringUtils.prependIfMissingIgnoreCase("", "xyz")` returns `"xyz"` of length 3. Compare `StringUtils.prependIfMissingIgnoreCase("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.prependIfMissingIgnoreCase` on your own data, which input would need a different downstream action from the case returning `xyz`?
