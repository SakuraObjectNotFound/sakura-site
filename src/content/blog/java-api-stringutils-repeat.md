---
title: "Testing StringUtils.repeat with contrasting Java inputs"
description: "Two rounds for the same helper. How long does intuition hold up? In Apache Commons Lang 3.17.0, StringUtils.repeat(\"a\", 3) returns aaa and StringUtils.repeat('z', 3) returns zzz."
pubDate: 2026-09-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，StringUtils.repeat(\"a\", 3) 得到 aaa，StringUtils.repeat('z', 3) 得到 zzz。"
---

`StringUtils.repeat("a", 3)` yields `aaa` and `StringUtils.repeat('z', 3)` yields `zzz`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.repeat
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
        show(StringUtils.repeat("a", 3));
        show(StringUtils.repeat('z', 3));
        show(StringUtils.repeat("ab", 3));
        show(StringUtils.repeat("ax", 3));
    }
}
```

## Read the return values line by line

```text
[aaa]
[zzz]
[ababab]
[axaxax]
```

The final line is an additional experiment. Changing `StringUtils.repeat("a", 3)` to `StringUtils.repeat("ax", 3)` gives `axaxax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-replaceignorecase/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I compared `"aaa"` from `StringUtils.repeat("a", 3)` with `"ababab"` from `StringUtils.repeat("ab", 3)`. Counting from one, the first difference is at position 2. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `StringUtils.repeat` on your own data, which input would need a different downstream action from the case returning `aaa`?
