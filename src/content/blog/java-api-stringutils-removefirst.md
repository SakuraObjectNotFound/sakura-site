---
title: "Testing StringUtils.removeFirst with contrasting Java inputs"
description: "A boundary case hiding between two quotation marks. In Apache Commons Lang 3.17.0, StringUtils.removeFirst(\"any\", \"\") returns any and StringUtils.removeFirst(\"abc\", \".?\") returns bc."
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.removeFirst(\"any\", \"\") 得到 any，StringUtils.removeFirst(\"abc\", \".?\") 得到 bc。"
---

`StringUtils.removeFirst("any", "")` yields `any` and `StringUtils.removeFirst("abc", ".?")` yields `bc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.removeFirst
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.removeFirst("any", ""));
        show(StringUtils.removeFirst("abc", ".?"));
        show(StringUtils.removeFirst("ABCabc123", "[a-z]"));
        show(StringUtils.removeFirst("anyx", ""));
    }
}
```

## Read the return values line by line

```text
[any]
[bc]
[ABCbc123]
[anyx]
```

The final line is an additional experiment. Changing `StringUtils.removeFirst("any", "")` to `StringUtils.removeFirst("anyx", "")` gives `anyx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.stripToEmpty with contrasting Java inputs](/blog/java-api-stringutils-striptoempty/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`StringUtils.removeFirst("any", "")` returns `"any"` of length 3. Compare `StringUtils.removeFirst("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.removeFirst` on your own data, which input would need a different downstream action from the case returning `any`?
