---
title: "Testing CharSetUtils.containsAny with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, CharSetUtils.containsAny(\"\") returns false and CharSetUtils.containsAny(\"hello\", \"el\") returns true."
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.containsAny(\"\") 得到 false，CharSetUtils.containsAny(\"hello\", \"el\") 得到 true。"
---

`CharSetUtils.containsAny("")` yields `false` and `CharSetUtils.containsAny("hello", "el")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharSetUtils.containsAny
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
        show(CharSetUtils.containsAny(""));
        show(CharSetUtils.containsAny("hello", "el"));
        show(CharSetUtils.containsAny("hello", "a-e"));
        show(CharSetUtils.containsAny("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[false]
```

The final line is an additional experiment. Changing `CharSetUtils.containsAny("")` to `CharSetUtils.containsAny("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharSetUtils.count with contrasting Java inputs](/blog/java-api-charsetutils-count/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

As an `if` condition, `CharSetUtils.containsAny("hello", "el")` takes the branch and `CharSetUtils.containsAny("", "el")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharSetUtils.containsAny` on your own data, which input would need a different downstream action from the case returning `false`?
