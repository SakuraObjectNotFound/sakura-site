---
title: "Testing StringUtils.substringBefore with contrasting Java inputs"
description: "Trace StringUtils.substringBefore in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.substringBefore 取第一个分隔符之前的文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.substringBefore("foo", 0)` yields `foo` and `StringUtils.substringBefore("abc", 0)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.substringBefore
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
        show(StringUtils.substringBefore("foo", 0));
        show(StringUtils.substringBefore("abc", 0));
        show(StringUtils.substringBefore("abc", "c"));
        show(StringUtils.substringBefore("foox", 0));
    }
}
```

## Read the return values line by line

```text
[foo]
[abc]
[ab]
[foox]
```

The final line is an additional experiment. Changing `StringUtils.substringBefore("foo", 0)` to `StringUtils.substringBefore("foox", 0)` gives `foox`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.substringBefore("foo", 0)` returns `"foo"` of length 3. Compare `StringUtils.substringBefore("", 0)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.substringBefore` on your own data, which input would need a different downstream action from the case returning `foo`?
