---
title: "Testing CharUtils.isAsciiAlphanumeric with contrasting Java inputs"
description: "Guess before you write the assertion. Does the library agree? In Apache Commons Lang 3.17.0, CharUtils.isAsciiAlphanumeric('3') returns true and CharUtils.isAsciiAlphanumeric('-') returns false."
pubDate: 2026-05-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "写断言前先猜一次，看看库和你有没有默契。用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlphanumeric('3') 得到 true，CharUtils.isAsciiAlphanumeric('-') 得到 false。"
---

`CharUtils.isAsciiAlphanumeric('3')` yields `true` and `CharUtils.isAsciiAlphanumeric('-')` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.isAsciiAlphanumeric
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.CharUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CharUtils.isAsciiAlphanumeric('3'));
        show(CharUtils.isAsciiAlphanumeric('-'));
        show(CharUtils.isAsciiAlphanumeric('a'));
        show(CharUtils.isAsciiAlphanumeric('4'));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[true]
```

The final line is an additional experiment. Changing `CharUtils.isAsciiAlphanumeric('3')` to `CharUtils.isAsciiAlphanumeric('4')` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.toChar with contrasting Java inputs](/blog/java-api-charutils-tochar/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

As an `if` condition, `CharUtils.isAsciiAlphanumeric('0')` takes the branch and `CharUtils.isAsciiAlphanumeric('-')` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharUtils.isAsciiAlphanumeric` on your own data, which input would need a different downstream action from the case returning `true`?
