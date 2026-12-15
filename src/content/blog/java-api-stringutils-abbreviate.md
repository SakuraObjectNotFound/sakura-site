---
title: "Testing StringUtils.abbreviate with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.abbreviate(\"short\", 10) returns short and StringUtils.abbreviate(\"abcdefg\", 8) returns abcdefg. Take a family photo for the next library upgrade."
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.abbreviate(\"short\", 10) 得到 short，StringUtils.abbreviate(\"abcdefg\", 8) 得到 abcdefg。给旧代码留张合影，升级后照着认人。"
---

`StringUtils.abbreviate("short", 10)` yields `short` and `StringUtils.abbreviate("abcdefg", 8)` yields `abcdefg`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.abbreviate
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
        show(StringUtils.abbreviate("short", 10));
        show(StringUtils.abbreviate("abcdefg", 8));
        show(StringUtils.abbreviate("abcdefg", 4));
        show(StringUtils.abbreviate("shortx", 10));
    }
}
```

## Read the return values line by line

```text
[short]
[abcdefg]
[a...]
[shortx]
```

The final line is an additional experiment. Changing `StringUtils.abbreviate("short", 10)` to `StringUtils.abbreviate("shortx", 10)` gives `shortx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.lowerCase with contrasting Java inputs](/blog/java-api-stringutils-lowercase/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I compared `"short"` from `StringUtils.abbreviate("short", 10)` with `"shortx"` from `StringUtils.abbreviate("shortx", 10)`. Counting from one, the first difference is at position 6. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `StringUtils.abbreviate` on your own data, which input would need a different downstream action from the case returning `short`?
