---
title: "Testing CharSetUtils.delete with contrasting Java inputs"
description: "Make a prediction and let Java grade it. In Apache Commons Lang 3.17.0, CharSetUtils.delete(\"hello\") returns hello and CharSetUtils.delete(\"hello\", \"l\") returns heo."
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "猜完再跑，Java 会给几分？用 Apache Commons Lang 3.17.0 试一次，CharSetUtils.delete(\"hello\") 得到 hello，CharSetUtils.delete(\"hello\", \"l\") 得到 heo。"
---

`CharSetUtils.delete("hello")` yields `hello` and `CharSetUtils.delete("hello", "l")` yields `heo`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharSetUtils.delete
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
        show(CharSetUtils.delete("hello"));
        show(CharSetUtils.delete("hello", "l"));
        show(CharSetUtils.delete("hello", "el"));
        show(CharSetUtils.delete("hellox"));
    }
}
```

## Read the return values line by line

```text
[hello]
[heo]
[ho]
[hellox]
```

The final line is an additional experiment. Changing `CharSetUtils.delete("hello")` to `CharSetUtils.delete("hellox")` gives `hellox`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharSetUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharSetUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharSetUtils.keep with contrasting Java inputs](/blog/java-api-charsetutils-keep/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

`CharSetUtils.delete("hello", "l")` returns `"heo"` of length 3. Compare `CharSetUtils.delete("", "l")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `CharSetUtils.delete` on your own data, which input would need a different downstream action from the case returning `hello`?
