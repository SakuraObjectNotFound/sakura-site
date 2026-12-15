---
title: "Testing StringUtils.reverseDelimited with contrasting Java inputs"
description: "Different outfits on the input. Can you recognise the results? In Apache Commons Lang 3.17.0, StringUtils.reverseDelimited(\"a b c\", '.') returns a b c and StringUtils.reverseDelimited(\"a.b.c\", '.') returns c.b.a."
pubDate: 2026-02-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "输入换了身衣服，认得出返回值吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.reverseDelimited(\"a b c\", '.') 得到 a b c，StringUtils.reverseDelimited(\"a.b.c\", '.') 得到 c.b.a。"
---

`StringUtils.reverseDelimited("a b c", '.')` yields `a b c` and `StringUtils.reverseDelimited("a.b.c", '.')` yields `c.b.a`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.reverseDelimited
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
        show(StringUtils.reverseDelimited("a b c", '.'));
        show(StringUtils.reverseDelimited("a.b.c", '.'));
        show(StringUtils.reverseDelimited("", '.'));
        show(StringUtils.reverseDelimited("a b cx", '.'));
    }
}
```

## Read the return values line by line

```text
[a b c]
[c.b.a]
[]
[a b cx]
```

The final line is an additional experiment. Changing `StringUtils.reverseDelimited("a b c", '.')` to `StringUtils.reverseDelimited("a b cx", '.')` gives `a b cx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.abbreviateMiddle with contrasting Java inputs](/blog/java-api-stringutils-abbreviatemiddle/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

`StringUtils.reverseDelimited("", '.')` returns `""` of length 0. Compare `StringUtils.reverseDelimited(" ", '.')`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.reverseDelimited` on your own data, which input would need a different downstream action from the case returning `a b c`?
