---
title: "Testing CharUtils.toString with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, CharUtils.toString('a') returns a and CharUtils.toString(null) returns null. Save a seat for null at the test table."
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，CharUtils.toString('a') 得到 a，CharUtils.toString(null) 得到 null。null 也来参加测试了，给它留个座。"
---

`CharUtils.toString('a')` yields `a` and `CharUtils.toString(null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.toString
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
        show(CharUtils.toString('a'));
        show(CharUtils.toString(null));
        show(CharUtils.toString('X'));
    }
}
```

## Read the return values line by line

```text
[a]
[null]
[X]
```

The final line is an additional experiment. Changing `CharUtils.toString('a')` to `CharUtils.toString('X')` gives `X`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.isAsciiAlphanumeric with contrasting Java inputs](/blog/java-api-charutils-isasciialphanumeric/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I would keep separate assertions for `CharUtils.toString('a')` and `CharUtils.toString(null)`. They return `"a"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `CharUtils.toString`.

## A question to consider

When you use `CharUtils.toString` on your own data, which input would need a different downstream action from the case returning `a`?
