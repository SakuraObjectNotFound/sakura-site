---
title: "Testing StringUtils.chomp with contrasting Java inputs"
description: "Trace StringUtils.chomp in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.chomp 去掉结尾的一个换行序列。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.chomp("foobar", "")` yields `foobar` and `StringUtils.chomp("foo ", "foo")` yields `"foo "`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.chomp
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
        show(StringUtils.chomp("foobar", ""));
        show(StringUtils.chomp("foo ", "foo"));
        show(StringUtils.chomp(" foo", "foo"));
        show(StringUtils.chomp("foobarx", ""));
    }
}
```

## Read the return values line by line

```text
[foobar]
[foo ]
[ ]
[foobarx]
```

The final line is an additional experiment. Changing `StringUtils.chomp("foobar", "")` to `StringUtils.chomp("foobarx", "")` gives `foobarx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNoneEmpty with contrasting Java inputs](/blog/java-api-stringutils-isnoneempty/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`StringUtils.chomp("foo ", "foo")` returns `"foo "` of length 4. Compare `StringUtils.chomp(" ", "")`, which returns `" "` of length 1. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.chomp` on your own data, which input would need a different downstream action from the case returning `foobar`?
