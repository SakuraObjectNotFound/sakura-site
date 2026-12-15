---
title: "Testing CharUtils.isAsciiAlphaUpper with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, CharUtils.isAsciiAlphaUpper('a') returns false and CharUtils.isAsciiAlphaUpper('A') returns true. Cover the results and test your muscle memory."
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，CharUtils.isAsciiAlphaUpper('a') 得到 false，CharUtils.isAsciiAlphaUpper('A') 得到 true。先遮住等号右边，考考肌肉记忆。"
---

`CharUtils.isAsciiAlphaUpper('a')` yields `false` and `CharUtils.isAsciiAlphaUpper('A')` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.isAsciiAlphaUpper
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
        show(CharUtils.isAsciiAlphaUpper('a'));
        show(CharUtils.isAsciiAlphaUpper('A'));
        show(CharUtils.isAsciiAlphaUpper('-'));
        show(CharUtils.isAsciiAlphaUpper('X'));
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

The final line is an additional experiment. Changing `CharUtils.isAsciiAlphaUpper('a')` to `CharUtils.isAsciiAlphaUpper('X')` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.toCharacterObject with contrasting Java inputs](/blog/java-api-charutils-tocharacterobject/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

As an `if` condition, `CharUtils.isAsciiAlphaUpper('A')` takes the branch and `CharUtils.isAsciiAlphaUpper('a')` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharUtils.isAsciiAlphaUpper` on your own data, which input would need a different downstream action from the case returning `false`?
