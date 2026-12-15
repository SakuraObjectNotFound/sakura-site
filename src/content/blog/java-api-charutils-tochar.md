---
title: "Testing CharUtils.toChar with contrasting Java inputs"
description: "These calls look like twins. Do their results? In Apache Commons Lang 3.17.0, CharUtils.toChar(\"A\") returns A and CharUtils.toChar(\"BA\") returns B."
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "这两个调用看着像双胞胎，返回值也像吗？用 Apache Commons Lang 3.17.0 试一次，CharUtils.toChar(\"A\") 得到 A，CharUtils.toChar(\"BA\") 得到 B。"
---

`CharUtils.toChar("A")` yields `A` and `CharUtils.toChar("BA")` yields `B`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.toChar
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
        show(CharUtils.toChar("A"));
        show(CharUtils.toChar("BA"));
        show(CharUtils.toChar("", 'X'));
        show(CharUtils.toChar("Ax"));
    }
}
```

## Read the return values line by line

```text
[A]
[B]
[X]
[A]
```

The final line is an additional experiment. Changing `CharUtils.toChar("A")` to `CharUtils.toChar("Ax")` gives `A`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.unicodeEscaped with contrasting Java inputs](/blog/java-api-charutils-unicodeescaped/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

`CharUtils.toChar("A")` returned `'A'`. When I tried `CharUtils.toChar("")`, it threw `IllegalArgumentException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `CharUtils.toChar` on your own data, which input would need a different downstream action from the case returning `A`?
