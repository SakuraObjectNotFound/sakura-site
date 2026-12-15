---
title: "Testing StringUtils.indexOf with contrasting Java inputs"
description: "An empty string walks in. Does the method name explain what follows? In Apache Commons Lang 3.17.0, StringUtils.indexOf(\"\", \"\") returns 0 and StringUtils.indexOf(\"\", ' ') returns -1."
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "空字符串往这一站，方法名够解释吗？用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOf(\"\", \"\") 得到 0，StringUtils.indexOf(\"\", ' ') 得到 -1。"
---

`StringUtils.indexOf("", "")` yields `0` and `StringUtils.indexOf("", ' ')` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.indexOf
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
        show(StringUtils.indexOf("", ""));
        show(StringUtils.indexOf("", ' '));
        show(StringUtils.indexOf("abc", "", 0));
        show(StringUtils.indexOf("x", ""));
    }
}
```

## Read the return values line by line

```text
[0]
[-1]
[0]
[0]
```

The final line is an additional experiment. Changing `StringUtils.indexOf("", "")` to `StringUtils.indexOf("x", "")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAlphanumericSpace with contrasting Java inputs](/blog/java-api-stringutils-isalphanumericspace/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I checked the objects passed to `show`. `StringUtils.indexOf("", "")` supplied `0` (`Integer`) and `StringUtils.indexOf("", " ")` supplied `-1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.indexOf` on your own data, which input would need a different downstream action from the case returning `0`?
