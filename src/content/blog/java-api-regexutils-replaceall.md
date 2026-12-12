---
title: "Testing RegExUtils.replaceAll with contrasting Java inputs"
description: "Trace RegExUtils.replaceAll in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-09-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 RegExUtils.replaceAll 替换正则的全部匹配。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`RegExUtils.replaceAll("", "", "zzz")` yields `zzz` and `RegExUtils.replaceAll("abc", "", "ZZ")` yields `ZZaZZbZZcZZ`. Run both calls again after upgrading the library and check the results against this pair.

## Run RegExUtils.replaceAll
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
        show(RegExUtils.replaceAll("", "", "zzz"));
        show(RegExUtils.replaceAll("abc", "", "ZZ"));
        show(RegExUtils.replaceAll("any", "", null));
        show(RegExUtils.replaceAll("x", "", "zzz"));
    }
}
```

## Read the return values line by line

```text
[zzz]
[ZZaZZbZZcZZ]
[any]
[zzzxzzz]
```

The final line is an additional experiment. Changing `RegExUtils.replaceAll("", "", "zzz")` to `RegExUtils.replaceAll("x", "", "zzz")` gives `zzzxzzz`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.replaceFirst with contrasting Java inputs](/blog/java-api-regexutils-replacefirst/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I compared `"zzz"` from `RegExUtils.replaceAll("", "", "zzz")` with `"zzzxzzz"` from `RegExUtils.replaceAll("x", "", "zzz")`. Counting from one, the first difference is at position 4. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `RegExUtils.replaceAll` on your own data, which input would need a different downstream action from the case returning `zzz`?
