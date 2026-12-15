---
title: "Testing CharUtils.isAsciiAlpha with contrasting Java inputs"
description: "Keep this cheat sheet handy for upgrade day. In Apache Commons Lang 3.17.0, CharUtils.isAsciiAlpha('3') returns false and CharUtils.isAsciiAlpha('A') returns true."
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "升级那天，把这份小抄翻出来。用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlpha('3') 得到 false，CharUtils.isAsciiAlpha('A') 得到 true。"
---

`CharUtils.isAsciiAlpha('3')` yields `false` and `CharUtils.isAsciiAlpha('A')` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.isAsciiAlpha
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
        show(CharUtils.isAsciiAlpha('3'));
        show(CharUtils.isAsciiAlpha('A'));
        show(CharUtils.isAsciiAlpha('a'));
        show(CharUtils.isAsciiAlpha('4'));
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

The final line is an additional experiment. Changing `CharUtils.isAsciiAlpha('3')` to `CharUtils.isAsciiAlpha('4')` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

As an `if` condition, `CharUtils.isAsciiAlpha('A')` takes the branch and `CharUtils.isAsciiAlpha('0')` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharUtils.isAsciiAlpha` on your own data, which input would need a different downstream action from the case returning `false`?
