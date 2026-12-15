---
title: "Testing StringUtils.replaceIgnoreCase with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.replaceIgnoreCase(\"FOO\", \"\", \"any\") returns FOO and StringUtils.replaceIgnoreCase(\"\", null, null) returns \"\". Give null a rehearsal before it turns up in production."
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceIgnoreCase(\"FOO\", \"\", \"any\") 得到 FOO，StringUtils.replaceIgnoreCase(\"\", null, null) 得到 \"\"。空值怎么处理？先让 null 在样例里走一趟。"
---

`StringUtils.replaceIgnoreCase("FOO", "", "any")` yields `FOO` and `StringUtils.replaceIgnoreCase("", null, null)` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceIgnoreCase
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
        show(StringUtils.replaceIgnoreCase("FOO", "", "any"));
        show(StringUtils.replaceIgnoreCase("", null, null));
        show(StringUtils.replaceIgnoreCase(null, null, null));
        show(StringUtils.replaceIgnoreCase("FOOx", "", "any"));
    }
}
```

## Read the return values line by line

```text
[FOO]
[]
[null]
[FOOx]
```

The final line is an additional experiment. Changing `StringUtils.replaceIgnoreCase("FOO", "", "any")` to `StringUtils.replaceIgnoreCase("FOOx", "", "any")` gives `FOOx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.unwrap with contrasting Java inputs](/blog/java-api-stringutils-unwrap/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.replaceIgnoreCase("FOO", "", "any")` returns `"FOO"` of length 3. Compare `StringUtils.replaceIgnoreCase("", "", "any")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replaceIgnoreCase` on your own data, which input would need a different downstream action from the case returning `FOO`?
