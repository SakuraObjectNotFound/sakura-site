---
title: "Testing CharUtils.isAsciiAlphaLower with contrasting Java inputs"
description: "Can two examples upend your first impression of a method name? In Apache Commons Lang 3.17.0, CharUtils.isAsciiAlphaLower('3') returns false and CharUtils.isAsciiAlphaLower('a') returns true."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两条样例，够不够戳破对方法名的第一印象？用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlphaLower('3') 得到 false，CharUtils.isAsciiAlphaLower('a') 得到 true。"
---

`CharUtils.isAsciiAlphaLower('3')` yields `false` and `CharUtils.isAsciiAlphaLower('a')` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.isAsciiAlphaLower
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
        show(CharUtils.isAsciiAlphaLower('3'));
        show(CharUtils.isAsciiAlphaLower('a'));
        show(CharUtils.isAsciiAlphaLower('A'));
        show(CharUtils.isAsciiAlphaLower('4'));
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

The final line is an additional experiment. Changing `CharUtils.isAsciiAlphaLower('3')` to `CharUtils.isAsciiAlphaLower('4')` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.isAsciiNumeric with contrasting Java inputs](/blog/java-api-charutils-isasciinumeric/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `CharUtils.isAsciiAlphaLower('a')` takes the branch and `CharUtils.isAsciiAlphaLower('0')` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharUtils.isAsciiAlphaLower` on your own data, which input would need a different downstream action from the case returning `false`?
