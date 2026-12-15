---
title: "Testing CharUtils.isAsciiNumeric with contrasting Java inputs"
description: "Two rounds for the same helper. How long does intuition hold up? In Apache Commons Lang 3.17.0, CharUtils.isAsciiNumeric('a') returns false and CharUtils.isAsciiNumeric('3') returns true."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiNumeric('a') 得到 false，CharUtils.isAsciiNumeric('3') 得到 true。"
---

`CharUtils.isAsciiNumeric('a')` yields `false` and `CharUtils.isAsciiNumeric('3')` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.isAsciiNumeric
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
        show(CharUtils.isAsciiNumeric('a'));
        show(CharUtils.isAsciiNumeric('3'));
        show(CharUtils.isAsciiNumeric('A'));
        show(CharUtils.isAsciiNumeric('X'));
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

The final line is an additional experiment. Changing `CharUtils.isAsciiNumeric('a')` to `CharUtils.isAsciiNumeric('X')` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.isAsciiAlphaUpper with contrasting Java inputs](/blog/java-api-charutils-isasciialphaupper/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `CharUtils.isAsciiNumeric('0')` takes the branch and `CharUtils.isAsciiNumeric('a')` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharUtils.isAsciiNumeric` on your own data, which input would need a different downstream action from the case returning `false`?
