---
title: "Testing CharUtils.unicodeEscaped with contrasting Java inputs"
description: "Trace CharUtils.unicodeEscaped in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharUtils.unicodeEscaped 显示字符的 Unicode 转义。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-01-10. First published on 2026-12-12.

Start with two calls. `CharUtils.unicodeEscaped('L')` yields `\u004c` and `CharUtils.unicodeEscaped('A')` yields `\u0041`. Keep the pair together when checking a library upgrade.

## Run CharUtils.unicodeEscaped
Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `CharUtils.unicodeEscaped('L')` to `CharUtils.unicodeEscaped('X')` gives `\u0058`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
Escaping depends on the format that consumes the text next. Pair the writer with a reader for the same format, then handle any later format boundary separately.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `\u004c`?
