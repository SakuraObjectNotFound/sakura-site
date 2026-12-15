---
title: "Testing StringUtils.unwrap with contrasting Java inputs"
description: "Eyes on the arguments. No peeking at the answers yet. In Apache Commons Lang 3.17.0, StringUtils.unwrap(\"a\", \"a\") returns a and StringUtils.unwrap(\"#A\", '#') returns #A."
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "看一眼输入，先别偷看答案。用 Apache Commons Lang 3.17.0 试一次，StringUtils.unwrap(\"a\", \"a\") 得到 a，StringUtils.unwrap(\"#A\", '#') 得到 #A。"
---

`StringUtils.unwrap("a", "a")` yields `a` and `StringUtils.unwrap("#A", '#')` yields `#A`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.unwrap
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
        show(StringUtils.unwrap("a", "a"));
        show(StringUtils.unwrap("#A", '#'));
        show(StringUtils.unwrap("abc", ""));
        show(StringUtils.unwrap("ax", "a"));
    }
}
```

## Read the return values line by line

```text
[a]
[#A]
[abc]
[ax]
```

The final line is an additional experiment. Changing `StringUtils.unwrap("a", "a")` to `StringUtils.unwrap("ax", "a")` gives `ax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.strip with contrasting Java inputs](/blog/java-api-stringutils-strip/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.unwrap("a", "a")` returns `"a"` of length 1. Compare `StringUtils.unwrap("", "a")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.unwrap` on your own data, which input would need a different downstream action from the case returning `a`?
