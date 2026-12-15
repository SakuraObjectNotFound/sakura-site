---
title: "Testing StringUtils.isNumeric with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, StringUtils.isNumeric(\"\") returns false and StringUtils.isNumeric(\"1\") returns true."
pubDate: 2026-10-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isNumeric(\"\") 得到 false，StringUtils.isNumeric(\"1\") 得到 true。"
---

`StringUtils.isNumeric("")` yields `false` and `StringUtils.isNumeric("1")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isNumeric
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
        show(StringUtils.isNumeric(""));
        show(StringUtils.isNumeric("1"));
        show(StringUtils.isNumeric("hkHKHik*khbkuh"));
        show(StringUtils.isNumeric("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```

The final line is an additional experiment. Changing `StringUtils.isNumeric("")` to `StringUtils.isNumeric("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.rightPad with contrasting Java inputs](/blog/java-api-stringutils-rightpad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

As an `if` condition, `StringUtils.isNumeric("0")` takes the branch and `StringUtils.isNumeric("")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isNumeric` on your own data, which input would need a different downstream action from the case returning `false`?
