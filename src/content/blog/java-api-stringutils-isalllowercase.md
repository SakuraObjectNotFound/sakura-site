---
title: "Testing StringUtils.isAllLowerCase with contrasting Java inputs"
description: "Trace StringUtils.isAllLowerCase in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-09-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.isAllLowerCase 验证全小写字段。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.isAllLowerCase(null)` yields `false` and `StringUtils.isAllLowerCase("abc")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAllLowerCase
Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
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
        show(StringUtils.isAllLowerCase(null));
        show(StringUtils.isAllLowerCase("abc"));
        show(StringUtils.isAllLowerCase(StringUtils.EMPTY));
        show(StringUtils.isAllLowerCase("abca"));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[true]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `StringUtils.isAllLowerCase("abc")` to `StringUtils.isAllLowerCase("abca")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isEmpty with contrasting Java inputs](/blog/java-api-stringutils-isempty/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `false`?
