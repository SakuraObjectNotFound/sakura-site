---
title: "Testing StringUtils.isAllLowerCase with contrasting Java inputs"
description: "Give null a rehearsal before it turns up in production. In Apache Commons Lang 3.17.0, StringUtils.isAllLowerCase(null) returns false and StringUtils.isAllLowerCase(\"abc\") returns true."
pubDate: 2026-09-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空值怎么处理？先让 null 在样例里走一趟。用 Apache Commons Lang 3.17.0 试一次，StringUtils.isAllLowerCase(null) 得到 false，StringUtils.isAllLowerCase(\"abc\") 得到 true。"
---

`StringUtils.isAllLowerCase(null)` yields `false` and `StringUtils.isAllLowerCase("abc")` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.isAllLowerCase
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

The final line is an additional experiment. Changing `StringUtils.isAllLowerCase("abc")` to `StringUtils.isAllLowerCase("abca")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isEmpty with contrasting Java inputs](/blog/java-api-stringutils-isempty/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

As an `if` condition, `StringUtils.isAllLowerCase("abc")` takes the branch and `StringUtils.isAllLowerCase("a,b")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.isAllLowerCase` on your own data, which input would need a different downstream action from the case returning `false`?
