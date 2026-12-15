---
title: "Testing CharUtils.toIntValue with contrasting Java inputs"
description: "Save these two calls and spare your future self a puzzled afternoon. In Apache Commons Lang 3.17.0, CharUtils.toIntValue('7') returns 7 and CharUtils.toIntValue('0') returns 0."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "把这两行塞进测试，给未来的自己省一次挠头。用 Apache Commons Lang 3.17.0 试一次，CharUtils.toIntValue('7') 得到 7，CharUtils.toIntValue('0') 得到 0。"
---

`CharUtils.toIntValue('7')` yields `7` and `CharUtils.toIntValue('0')` yields `0`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.toIntValue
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
        show(CharUtils.toIntValue('7'));
        show(CharUtils.toIntValue('0'));
        show(CharUtils.toIntValue('5'));
        show(CharUtils.toIntValue('8'));
    }
}
```

## Read the return values line by line

```text
[7]
[0]
[5]
[8]
```

The final line is an additional experiment. Changing `CharUtils.toIntValue('7')` to `CharUtils.toIntValue('8')` gives `8`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.isAsciiAlphaLower with contrasting Java inputs](/blog/java-api-charutils-isasciialphalower/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I checked the objects passed to `show`. `CharUtils.toIntValue('7')` supplied `7` (`Integer`) and `CharUtils.toIntValue('1')` supplied `1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `CharUtils.toIntValue` on your own data, which input would need a different downstream action from the case returning `7`?
