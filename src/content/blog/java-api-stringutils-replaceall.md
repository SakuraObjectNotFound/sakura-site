---
title: "Testing StringUtils.replaceAll with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.replaceAll(\"\", \"\", \"zzz\") returns zzz and StringUtils.replaceAll(\"any\", null, \"\") returns any. Here comes null. Which side of the call gets it?"
pubDate: 2026-10-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceAll(\"\", \"\", \"zzz\") 得到 zzz，StringUtils.replaceAll(\"any\", null, \"\") 得到 any。轮到 null 露面，先看看哪边接住了它。"
---

`StringUtils.replaceAll("", "", "zzz")` yields `zzz` and `StringUtils.replaceAll("any", null, "")` yields `any`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceAll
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
        show(StringUtils.replaceAll("", "", "zzz"));
        show(StringUtils.replaceAll("any", null, ""));
        show(StringUtils.replaceAll("abc", "", "ZZ"));
        show(StringUtils.replaceAll("x", "", "zzz"));
    }
}
```

## Read the return values line by line

```text
[zzz]
[any]
[ZZaZZbZZcZZ]
[zzzxzzz]
```

The final line is an additional experiment. Changing `StringUtils.replaceAll("", "", "zzz")` to `StringUtils.replaceAll("x", "", "zzz")` gives `zzzxzzz`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.lastIndexOfAny with contrasting Java inputs](/blog/java-api-stringutils-lastindexofany/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I compared `"zzz"` from `StringUtils.replaceAll("", "", "zzz")` with `"zzzxzzz"` from `StringUtils.replaceAll("x", "", "zzz")`. Counting from one, the first difference is at position 4. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `StringUtils.replaceAll` on your own data, which input would need a different downstream action from the case returning `zzz`?
