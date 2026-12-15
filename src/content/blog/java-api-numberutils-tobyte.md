---
title: "Testing NumberUtils.toByte with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, NumberUtils.toByte(\"\") returns 0 and NumberUtils.toByte(\"123\") returns 123."
pubDate: 2026-06-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，NumberUtils.toByte(\"\") 得到 0，NumberUtils.toByte(\"123\") 得到 123。"
---

`NumberUtils.toByte("")` yields `0` and `NumberUtils.toByte("123")` yields `123`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.toByte
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.toByte(""));
        show(NumberUtils.toByte("123"));
        show(NumberUtils.toByte("", (byte) 5));
        show(NumberUtils.toByte("x"));
    }
}
```

## Read the return values line by line

```text
[0]
[123]
[5]
[0]
```

The final line is an additional experiment. Changing `NumberUtils.toByte("")` to `NumberUtils.toByte("x")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing NumberUtils.isParsable with contrasting Java inputs](/blog/java-api-numberutils-isparsable/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I checked the objects passed to `show`. `NumberUtils.toByte("123")` supplied `123` (`Byte`) and `NumberUtils.toByte("é")` supplied `0` (`Byte`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `NumberUtils.toByte` on your own data, which input would need a different downstream action from the case returning `0`?
