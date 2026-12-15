---
title: "Testing CharUtils.unicodeEscaped with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, CharUtils.unicodeEscaped('L') returns \\u004c and CharUtils.unicodeEscaped('A') returns \\u0041. Cover the results and test your muscle memory."
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，CharUtils.unicodeEscaped('L') 得到 \\u004c，CharUtils.unicodeEscaped('A') 得到 \\u0041。先遮住等号右边，考考肌肉记忆。"
---

`CharUtils.unicodeEscaped('L')` yields `\u004c` and `CharUtils.unicodeEscaped('A')` yields `\u0041`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.unicodeEscaped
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
        show(CharUtils.unicodeEscaped('L'));
        show(CharUtils.unicodeEscaped('A'));
        show(CharUtils.unicodeEscaped(null));
        show(CharUtils.unicodeEscaped('X'));
    }
}
```

## Read the return values line by line

```text
[\u004c]
[\u0041]
[null]
[\u0058]
```

The final line is an additional experiment. Changing `CharUtils.unicodeEscaped('L')` to `CharUtils.unicodeEscaped('X')` gives `\u0058`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I would keep separate assertions for `CharUtils.unicodeEscaped('L')` and `CharUtils.unicodeEscaped(null)`. They return `"\\u004c"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `CharUtils.unicodeEscaped`.

## A question to consider

When you use `CharUtils.unicodeEscaped` on your own data, which input would need a different downstream action from the case returning `\u004c`?
