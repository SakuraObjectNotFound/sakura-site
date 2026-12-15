---
title: "Testing CharSetUtils.keep with contrasting Java inputs"
description: "Keep this cheat sheet handy for upgrade day. In Apache Commons Lang 3.17.0, CharSetUtils.keep(\"----\", \"-\") returns ---- and CharSetUtils.keep(\"hello\", \"l\") returns ll."
pubDate: 2026-03-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "升级那天，把这份小抄翻出来。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.keep(\"----\", \"-\") 得到 ----，CharSetUtils.keep(\"hello\", \"l\") 得到 ll。"
---

`CharSetUtils.keep("----", "-")` yields `----` and `CharSetUtils.keep("hello", "l")` yields `ll`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharSetUtils.keep
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharSetUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharSetUtils.keep("----", "-"));
        show(CharSetUtils.keep("hello", "l"));
        show(CharSetUtils.keep("hello", "el"));
        show(CharSetUtils.keep("----x", "-"));
    }
}
```

## Read the return values line by line

```text
[----]
[ll]
[ell]
[----]
```

The final line is an additional experiment. Changing `CharSetUtils.keep("----", "-")` to `CharSetUtils.keep("----x", "-")` gives `----`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

`CharSetUtils.keep("----", "-")` returns `"----"` of length 4. Compare `CharSetUtils.keep("----", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `CharSetUtils.keep` on your own data, which input would need a different downstream action from the case returning `----`?
