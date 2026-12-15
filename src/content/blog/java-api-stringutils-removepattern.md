---
title: "Testing StringUtils.removePattern with contrasting Java inputs"
description: "Spot the null. Is it coming or going? In Apache Commons Lang 3.17.0, StringUtils.removePattern(\"any\", null) returns any and StringUtils.removePattern(\"ABCabc123\", \"[a-z]\") returns ABC123."
pubDate: 2026-08-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removePattern(\"any\", null) 得到 any，StringUtils.removePattern(\"ABCabc123\", \"[a-z]\") 得到 ABC123。"
---

`StringUtils.removePattern("any", null)` yields `any` and `StringUtils.removePattern("ABCabc123", "[a-z]")` yields `ABC123`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.removePattern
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
        show(StringUtils.removePattern("any", null));
        show(StringUtils.removePattern("ABCabc123", "[a-z]"));
        show(StringUtils.removePattern("", ""));
        show(StringUtils.removePattern("anyx", null));
    }
}
```

## Read the return values line by line

```text
[any]
[ABC123]
[]
[anyx]
```

The final line is an additional experiment. Changing `StringUtils.removePattern("any", null)` to `StringUtils.removePattern("anyx", null)` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.deleteWhitespace with contrasting Java inputs](/blog/java-api-stringutils-deletewhitespace/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.removePattern("any", null)` returns `"any"` of length 3. Compare `StringUtils.removePattern("", null)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.removePattern` on your own data, which input would need a different downstream action from the case returning `any`?
