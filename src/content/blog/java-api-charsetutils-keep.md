---
title: "Testing CharSetUtils.keep with contrasting Java inputs"
description: "Trace CharSetUtils.keep in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-03-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharSetUtils.keep 只保留集合内的字符。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
