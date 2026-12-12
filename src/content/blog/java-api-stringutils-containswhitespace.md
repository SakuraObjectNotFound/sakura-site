---
title: "Testing StringUtils.containsWhitespace with contrasting Java inputs"
description: "Trace StringUtils.containsWhitespace in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.containsWhitespace 检测文本中间的空白。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.containsWhitespace("")` yields `false` and `StringUtils.containsWhitespace(" ")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.containsWhitespace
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
        show(StringUtils.containsWhitespace(""));
        show(StringUtils.containsWhitespace(" "));
        show(StringUtils.containsWhitespace("a\t"));
        show(StringUtils.containsWhitespace("x"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[false]
```

The final line is an additional experiment. Changing `StringUtils.containsWhitespace("")` to `StringUtils.containsWhitespace("x")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsContainsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsContainsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.overlay with contrasting Java inputs](/blog/java-api-stringutils-overlay/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

As an `if` condition, `StringUtils.containsWhitespace("a\t")` takes the branch and `StringUtils.containsWhitespace("a")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.containsWhitespace` on your own data, which input would need a different downstream action from the case returning `false`?
