---
title: "Testing RegExUtils.replacePattern with contrasting Java inputs"
description: "Give null a rehearsal before it turns up in production. In Apache Commons Lang 3.17.0, RegExUtils.replacePattern(\"\", \"\", \"zzz\") returns zzz and RegExUtils.replacePattern(\"any\", \"\", null) returns any."
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，RegExUtils.replacePattern(\"\", \"\", \"zzz\") 得到 zzz，RegExUtils.replacePattern(\"any\", \"\", null) 得到 any。"
---

`RegExUtils.replacePattern("", "", "zzz")` yields `zzz` and `RegExUtils.replacePattern("any", "", null)` yields `any`. Run both calls again after upgrading the library and check the results against this pair.

## Run RegExUtils.replacePattern
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.RegExUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(RegExUtils.replacePattern("", "", "zzz"));
        show(RegExUtils.replacePattern("any", "", null));
        show(RegExUtils.replacePattern("ABCabc123", "[a-z]", "_"));
        show(RegExUtils.replacePattern("x", "", "zzz"));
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

The final line is an additional experiment. Changing `RegExUtils.replacePattern("", "", "zzz")` to `RegExUtils.replacePattern("x", "", "zzz")` gives `zzzxzzz`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.removePattern with contrasting Java inputs](/blog/java-api-regexutils-removepattern/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I compared `"zzz"` from `RegExUtils.replacePattern("", "", "zzz")` with `"zzzxzzz"` from `RegExUtils.replacePattern("x", "", "zzz")`. Counting from one, the first difference is at position 4. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `RegExUtils.replacePattern` on your own data, which input would need a different downstream action from the case returning `zzz`?
