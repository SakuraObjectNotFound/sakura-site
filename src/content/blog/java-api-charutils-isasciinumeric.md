---
title: "Testing CharUtils.isAsciiNumeric with contrasting Java inputs"
description: "Trace CharUtils.isAsciiNumeric in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 CharUtils.isAsciiNumeric 判断 ASCII 数字字符。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`CharUtils.isAsciiNumeric('a')` yields `false` and `CharUtils.isAsciiNumeric('3')` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run CharUtils.isAsciiNumeric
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
        show(CharUtils.isAsciiNumeric('a'));
        show(CharUtils.isAsciiNumeric('3'));
        show(CharUtils.isAsciiNumeric('A'));
        show(CharUtils.isAsciiNumeric('X'));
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

The final line is an additional experiment. Changing `CharUtils.isAsciiNumeric('a')` to `CharUtils.isAsciiNumeric('X')` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Lang · CharUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/CharUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing CharUtils.isAsciiAlphaUpper with contrasting Java inputs](/blog/java-api-charutils-isasciialphaupper/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `CharUtils.isAsciiNumeric('0')` takes the branch and `CharUtils.isAsciiNumeric('a')` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `CharUtils.isAsciiNumeric` on your own data, which input would need a different downstream action from the case returning `false`?
