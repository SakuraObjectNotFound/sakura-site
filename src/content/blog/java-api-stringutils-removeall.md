---
title: "Testing StringUtils.removeAll with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, StringUtils.removeAll(\"any\", \"\") returns any and StringUtils.removeAll(\"ABCabc123abc\", \"[a-z]\") returns ABC123."
pubDate: 2026-01-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removeAll(\"any\", \"\") 得到 any，StringUtils.removeAll(\"ABCabc123abc\", \"[a-z]\") 得到 ABC123。"
---

`StringUtils.removeAll("any", "")` yields `any` and `StringUtils.removeAll("ABCabc123abc", "[a-z]")` yields `ABC123`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.removeAll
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
        show(StringUtils.removeAll("any", ""));
        show(StringUtils.removeAll("ABCabc123abc", "[a-z]"));
        show(StringUtils.removeAll(null, ""));
        show(StringUtils.removeAll("anyx", ""));
    }
}
```

## Read the return values line by line

```text
[any]
[ABC123]
[null]
[anyx]
```

The final line is an additional experiment. Changing `StringUtils.removeAll("any", "")` to `StringUtils.removeAll("anyx", "")` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.chomp with contrasting Java inputs](/blog/java-api-stringutils-chomp/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.removeAll("any", "")` returns `"any"` of length 3. Compare `StringUtils.removeAll("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.removeAll` on your own data, which input would need a different downstream action from the case returning `any`?
