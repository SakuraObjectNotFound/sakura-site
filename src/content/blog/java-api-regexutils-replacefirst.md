---
title: "Testing RegExUtils.replaceFirst with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, RegExUtils.replaceFirst(\"\", \"\", \"zzz\") returns zzz and RegExUtils.replaceFirst(\"abc\", \"\", \"ZZ\") returns ZZabc."
pubDate: 2026-07-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，RegExUtils.replaceFirst(\"\", \"\", \"zzz\") 得到 zzz，RegExUtils.replaceFirst(\"abc\", \"\", \"ZZ\") 得到 ZZabc。"
---

`RegExUtils.replaceFirst("", "", "zzz")` yields `zzz` and `RegExUtils.replaceFirst("abc", "", "ZZ")` yields `ZZabc`. Run both calls again after upgrading the library and check the results against this pair.

## Run RegExUtils.replaceFirst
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
        show(RegExUtils.replaceFirst("", "", "zzz"));
        show(RegExUtils.replaceFirst("abc", "", "ZZ"));
        show(RegExUtils.replaceFirst("any", "", null));
        show(RegExUtils.replaceFirst("x", "", "zzz"));
    }
}
```

## Read the return values line by line

```text
[zzz]
[ZZabc]
[any]
[zzzx]
```

The final line is an additional experiment. Changing `RegExUtils.replaceFirst("", "", "zzz")` to `RegExUtils.replaceFirst("x", "", "zzz")` gives `zzzx`.

## Sources and further reading
- [2024 · Apache Commons Lang · RegExUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/RegExUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing RegExUtils.removeAll with contrasting Java inputs](/blog/java-api-regexutils-removeall/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I compared `"zzz"` from `RegExUtils.replaceFirst("", "", "zzz")` with `"zzzx"` from `RegExUtils.replaceFirst("x", "", "zzz")`. Counting from one, the first difference is at position 4. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `RegExUtils.replaceFirst` on your own data, which input would need a different downstream action from the case returning `zzz`?
