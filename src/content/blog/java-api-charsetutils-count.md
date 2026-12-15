---
title: "Testing CharSetUtils.count with contrasting Java inputs"
description: "Those empty quotes are doing real work. In Apache Commons Lang 3.17.0, CharSetUtils.count(\"\") returns 0 and CharSetUtils.count(\"hello\", \"el\") returns 3."
pubDate: 2026-05-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "别把那对空引号当成排版失误。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.count(\"\") 得到 0，CharSetUtils.count(\"hello\", \"el\") 得到 3。"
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
