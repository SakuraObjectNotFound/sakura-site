---
title: "Testing StringUtils.wrapIfMissing with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.wrapIfMissing(\"x\", '/') returns /x/ and StringUtils.wrapIfMissing(\"/\", \"/\") returns /. A two-minute interview for a Java helper."
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.wrapIfMissing(\"x\", '/') 得到 /x/，StringUtils.wrapIfMissing(\"/\", \"/\") 得到 /。给这位工具类同事做个两分钟面试。"
---

`StringUtils.wrapIfMissing("x", '/')` yields `/x/` and `StringUtils.wrapIfMissing("/", "/")` yields `/`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.wrapIfMissing
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.wrapIfMissing("x", '/'));
        show(StringUtils.wrapIfMissing("/", "/"));
        show(StringUtils.wrapIfMissing("/", "ab"));
        show(StringUtils.wrapIfMissing("xx", '/'));
    }
}
```

## Read the return values line by line

```text
[/x/]
[/]
[ab/ab]
[/xx/]
```

The final line is an additional experiment. Changing `StringUtils.wrapIfMissing("x", '/')` to `StringUtils.wrapIfMissing("xx", '/')` gives `/xx/`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.prependIfMissing with contrasting Java inputs](/blog/java-api-stringutils-prependifmissing/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`StringUtils.wrapIfMissing("x", '/')` returns `"/x/"` of length 3. Compare `StringUtils.wrapIfMissing("", '/')`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.wrapIfMissing` on your own data, which input would need a different downstream action from the case returning `/x/`?
