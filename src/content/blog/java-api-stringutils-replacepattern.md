---
title: "Testing StringUtils.replacePattern with contrasting Java inputs"
description: "Today’s special guest goes by the name of null. In Apache Commons Lang 3.17.0, StringUtils.replacePattern(\"\", \"\", \"zzz\") returns zzz and StringUtils.replacePattern(\"any\", \"\", null) returns any."
pubDate: 2026-10-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "这组调用有位特殊嘉宾，名字就叫 null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replacePattern(\"\", \"\", \"zzz\") 得到 zzz，StringUtils.replacePattern(\"any\", \"\", null) 得到 any。"
---

`StringUtils.replacePattern("", "", "zzz")` yields `zzz` and `StringUtils.replacePattern("any", "", null)` yields `any`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replacePattern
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
        show(StringUtils.replacePattern("", "", "zzz"));
        show(StringUtils.replacePattern("any", "", null));
        show(StringUtils.replacePattern("ABCabc123", "[a-z]", "_"));
        show(StringUtils.replacePattern("x", "", "zzz"));
    }
}
```

## Read the return values line by line

```text
[zzz]
[any]
[ABC___123]
[zzzxzzz]
```

The final line is an additional experiment. Changing `StringUtils.replacePattern("", "", "zzz")` to `StringUtils.replacePattern("x", "", "zzz")` gives `zzzxzzz`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceEachRepeatedly with contrasting Java inputs](/blog/java-api-stringutils-replaceeachrepeatedly/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.replacePattern("", "", "zzz")` returns `"zzz"` of length 3. Compare `StringUtils.replacePattern("", " ", "zzz")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replacePattern` on your own data, which input would need a different downstream action from the case returning `zzz`?
