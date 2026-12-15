---
title: "Testing ObjectUtils.mode with contrasting Java inputs"
description: "At review time, which line earns a place in the regression suite? In Apache Commons Lang 3.17.0, ObjectUtils.mode(\"foo\", \"bar\", \"baz\", \"foo\") returns foo and ObjectUtils.mode(\"foo\", \"bar\", \"baz\", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9)) returns 9."
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "代码评审现场，哪一行更值得留作回归测试？用 Apache Commons Lang 3.17.0 试一次，ObjectUtils.mode(\"foo\", \"bar\", \"baz\", \"foo\") 得到 foo，ObjectUtils.mode(\"foo\", \"bar\", \"baz\", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9)) 得到 9。"
---

`ObjectUtils.mode("foo", "bar", "baz", "foo")` yields `foo` and `ObjectUtils.mode("foo", "bar", "baz", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9))` yields `9`. Run both calls again after upgrading the library and check the results against this pair.

## Run ObjectUtils.mode
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ObjectUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ObjectUtils.mode("foo", "bar", "baz", "foo"));
        show(ObjectUtils.mode("foo", "bar", "baz", Integer.valueOf(9), Integer.valueOf(10), Integer.valueOf(9)));
        show(ObjectUtils.mode("foo", "bar", "baz"));
        show(ObjectUtils.mode("foox", "bar", "baz", "foo"));
    }
}
```

## Read the return values line by line

```text
[foo]
[9]
[null]
[null]
```

The final line is an additional experiment. Changing `ObjectUtils.mode("foo", "bar", "baz", "foo")` to `ObjectUtils.mode("foox", "bar", "baz", "foo")` gives `null`.

## Sources and further reading
- [2024 · Apache Commons Lang · ObjectUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ObjectUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ObjectUtils.isNotEmpty with contrasting Java inputs](/blog/java-api-objectutils-isnotempty/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I would keep separate assertions for `ObjectUtils.mode("foo", "bar", "baz", "foo")` and `ObjectUtils.mode("", "bar", "baz", "foo")`. They return `"foo"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `ObjectUtils.mode`.

## A question to consider

When you use `ObjectUtils.mode` on your own data, which input would need a different downstream action from the case returning `foo`?
