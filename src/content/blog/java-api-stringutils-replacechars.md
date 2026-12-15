---
title: "Testing StringUtils.replaceChars with contrasting Java inputs"
description: "The zero-length string gets a speaking part. In Apache Commons Lang 3.17.0, StringUtils.replaceChars(\"abc\", \"\", \"\") returns abc and StringUtils.replaceChars(\"abc\", \"b\", \"\") returns ac."
pubDate: 2026-11-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "长度为零的字符串也有戏份。用 Apache Commons Lang 3.17.0 试一次，StringUtils.replaceChars(\"abc\", \"\", \"\") 得到 abc，StringUtils.replaceChars(\"abc\", \"b\", \"\") 得到 ac。"
---

`StringUtils.replaceChars("abc", "", "")` yields `abc` and `StringUtils.replaceChars("abc", "b", "")` yields `ac`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replaceChars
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
        show(StringUtils.replaceChars("abc", "", ""));
        show(StringUtils.replaceChars("abc", "b", ""));
        show(StringUtils.replaceChars("abc", "b", "x"));
        show(StringUtils.replaceChars("abca", "", ""));
    }
}
```

## Read the return values line by line

```text
[abc]
[ac]
[axc]
[abca]
```

The final line is an additional experiment. Changing `StringUtils.replaceChars("abc", "", "")` to `StringUtils.replaceChars("abca", "", "")` gives `abca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.lastIndexOf with contrasting Java inputs](/blog/java-api-stringutils-lastindexof/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

`StringUtils.replaceChars("abc", "", "")` returns `"abc"` of length 3. Compare `StringUtils.replaceChars("", "", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replaceChars` on your own data, which input would need a different downstream action from the case returning `abc`?
