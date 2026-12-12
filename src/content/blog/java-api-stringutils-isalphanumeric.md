---
title: "Testing StringUtils.isAlphanumeric with contrasting Java inputs"
description: "Trace StringUtils.isAlphanumeric in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-10-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.isAlphanumeric 判断字母数字混合字段。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.isAlphanumeric("")` yields `false` and `StringUtils.isAlphanumeric("a")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAlphanumeric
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
        show(StringUtils.isAlphanumeric(""));
        show(StringUtils.isAlphanumeric("a"));
        show(StringUtils.isAlphanumeric("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isAlphanumeric("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[true]
```

The final line is an additional experiment. Changing `StringUtils.isAlphanumeric("")` to `StringUtils.isAlphanumeric("x")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isNumeric with contrasting Java inputs](/blog/java-api-stringutils-isnumeric/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

As an `if` condition, `StringUtils.isAlphanumeric("é")` takes the branch and `StringUtils.isAlphanumeric("")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAlphanumeric` on your own data, which input would need a different downstream action from the case returning `false`?
