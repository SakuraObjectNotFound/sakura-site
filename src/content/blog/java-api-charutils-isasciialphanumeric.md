---
title: "Testing CharUtils.isAsciiAlphanumeric with contrasting Java inputs"
description: "Trace CharUtils.isAsciiAlphanumeric in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-05-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharUtils.isAsciiAlphanumeric 识别 ASCII 字母和数字。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-05-30. First published on 2026-12-12.

Start with two calls. `CharUtils.isAsciiAlphanumeric('3')` yields `true` and `CharUtils.isAsciiAlphanumeric('-')` yields `false`. Keep the pair together when checking a library upgrade.

## Run CharUtils.isAsciiAlphanumeric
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
        show(CharUtils.isAsciiAlphanumeric('3'));
        show(CharUtils.isAsciiAlphanumeric('-'));
        show(CharUtils.isAsciiAlphanumeric('a'));
        show(CharUtils.isAsciiAlphanumeric('4'));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[true]
[true]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `CharUtils.isAsciiAlphanumeric('3')` to `CharUtils.isAsciiAlphanumeric('4')` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.toChar with contrasting Java inputs](/blog/java-api-charutils-tochar/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `true`?
