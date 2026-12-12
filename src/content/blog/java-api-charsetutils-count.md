---
title: "Testing CharSetUtils.count with contrasting Java inputs"
description: "Trace CharSetUtils.count in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-05-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharSetUtils.count 统计字符集合的命中数。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`CharSetUtils.count("")` yields `0` and `CharSetUtils.count("hello", "el")` yields `3`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharSetUtils.count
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
        show(CharSetUtils.count(""));
        show(CharSetUtils.count("hello", "el"));
        show(CharSetUtils.count("hello", "a-z"));
        show(CharSetUtils.count("x"));
    }
}
```

## Read the return values line by line

```text
[0]
[3]
[5]
[0]
```

The final line is an additional experiment. Changing `CharSetUtils.count("")` to `CharSetUtils.count("x")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharSetUtils.delete with contrasting Java inputs](/blog/java-api-charsetutils-delete/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I checked the objects passed to `show`. `CharSetUtils.count("hello", "el")` supplied `3` (`Integer`) and `CharSetUtils.count("", "el")` supplied `0` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `CharSetUtils.count` on your own data, which input would need a different downstream action from the case returning `0`?
