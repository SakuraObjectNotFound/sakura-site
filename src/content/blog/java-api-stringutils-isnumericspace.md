---
title: "Testing StringUtils.isNumericSpace with contrasting Java inputs"
description: "Trace StringUtils.isNumericSpace in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.isNumericSpace 识别带普通空格的数字字段。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.isNumericSpace("")` yields `true` and `StringUtils.isNumericSpace("_")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isNumericSpace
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
        show(StringUtils.isNumericSpace(""));
        show(StringUtils.isNumericSpace("_"));
        show(StringUtils.isNumericSpace("hkHKHik6iUGHKJgU7tUJgKJGI87GIkug"));
        show(StringUtils.isNumericSpace("x"));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[false]
[false]
```

The final line is an additional experiment. Changing `StringUtils.isNumericSpace("")` to `StringUtils.isNumericSpace("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsIsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsIsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.prependIfMissingIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-prependifmissingignorecase/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

As an `if` condition, `StringUtils.isNumericSpace("")` takes the branch and `StringUtils.isNumericSpace("é")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isNumericSpace` on your own data, which input would need a different downstream action from the case returning `true`?
