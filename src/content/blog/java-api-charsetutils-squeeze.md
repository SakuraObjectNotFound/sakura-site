---
title: "Testing CharSetUtils.squeeze with contrasting Java inputs"
description: "One method, a revolving cast of arguments. In Apache Commons Lang 3.17.0, CharSetUtils.squeeze(\"hello\") returns hello and CharSetUtils.squeeze(\"hello\", \"el\") returns helo."
pubDate: 2026-08-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "方法只点一次名，参数轮流上场。用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.squeeze(\"hello\") 得到 hello，CharSetUtils.squeeze(\"hello\", \"el\") 得到 helo。"
---

`CharSetUtils.squeeze("hello")` yields `hello` and `CharSetUtils.squeeze("hello", "el")` yields `helo`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharSetUtils.squeeze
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
        show(CharSetUtils.squeeze("hello"));
        show(CharSetUtils.squeeze("hello", "el"));
        show(CharSetUtils.squeeze("helloo", "l"));
        show(CharSetUtils.squeeze("hellox"));
    }
}
```

## Read the return values line by line

```text
[hello]
[helo]
[heloo]
[hellox]
```

The final line is an additional experiment. Changing `CharSetUtils.squeeze("hello")` to `CharSetUtils.squeeze("hellox")` gives `hellox`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharSetUtils.containsAny with contrasting Java inputs](/blog/java-api-charsetutils-containsany/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`CharSetUtils.squeeze("hello", "el")` returns `"helo"` of length 4. Compare `CharSetUtils.squeeze("", "el")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `CharSetUtils.squeeze` on your own data, which input would need a different downstream action from the case returning `hello`?
