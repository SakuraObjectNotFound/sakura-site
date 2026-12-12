---
title: "Testing CharUtils.isAsciiAlphaLower with contrasting Java inputs"
description: "Trace CharUtils.isAsciiAlphaLower in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharUtils.isAsciiAlphaLower 限制为 ASCII 小写字母。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

Archive date 2026-12-09. First published on 2026-12-12.

Start with two calls. `CharUtils.isAsciiAlphaLower('3')` yields `false` and `CharUtils.isAsciiAlphaLower('a')` yields `true`. Keep the pair together when checking a library upgrade.

## Run CharUtils.isAsciiAlphaLower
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
        show(CharUtils.isAsciiAlphaLower('3'));
        show(CharUtils.isAsciiAlphaLower('a'));
        show(CharUtils.isAsciiAlphaLower('A'));
        show(CharUtils.isAsciiAlphaLower('4'));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[false]
[false]
```
The print helper supplies the outer brackets so that empty strings and array boundaries remain visible.

The final line is an additional experiment. Changing `CharUtils.isAsciiAlphaLower('3')` to `CharUtils.isAsciiAlphaLower('4')` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.isAsciiNumeric with contrasting Java inputs](/blog/java-api-charutils-isasciinumeric/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Before applying the rule to user text, add an accented letter, a full-width digit or a mixed-case sample. Protocol fields and display names often need different character ranges.

## A question to consider
In your own data, which input would need a different downstream action from the case returning `false`?
