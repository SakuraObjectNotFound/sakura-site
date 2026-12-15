---
title: "Testing CharUtils.toCharacterObject with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, CharUtils.toCharacterObject('a') returns a and CharUtils.toCharacterObject(\"\") returns null."
pubDate: 2026-09-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，CharUtils.toCharacterObject('a') 得到 a，CharUtils.toCharacterObject(\"\") 得到 null。"
---

`CharUtils.toCharacterObject('a')` yields `a` and `CharUtils.toCharacterObject("")` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.toCharacterObject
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
        show(CharUtils.toCharacterObject('a'));
        show(CharUtils.toCharacterObject(""));
        show(CharUtils.toCharacterObject(null));
        show(CharUtils.toCharacterObject('X'));
    }
}
```

## Read the return values line by line

```text
[a]
[null]
[null]
[X]
```

The final line is an additional experiment. Changing `CharUtils.toCharacterObject('a')` to `CharUtils.toCharacterObject('X')` gives `X`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.toString with contrasting Java inputs](/blog/java-api-charutils-tostring/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I would keep separate assertions for `CharUtils.toCharacterObject("")` and `CharUtils.toCharacterObject(" ")`. They return `null` and `' '`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `CharUtils.toCharacterObject`.

## A question to consider

When you use `CharUtils.toCharacterObject` on your own data, which input would need a different downstream action from the case returning `a`?
