---
title: "Testing StringUtils.lastIndexOf with contrasting Java inputs"
description: "Trace StringUtils.lastIndexOf in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-11-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.lastIndexOf 从尾端定位子串。比较 4 组实际调用，分清返回值怎样随输入改变。"
---

`StringUtils.lastIndexOf("", "")` yields `0` and `StringUtils.lastIndexOf("", "a")` yields `-1`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.lastIndexOf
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
        show(StringUtils.lastIndexOf("", ""));
        show(StringUtils.lastIndexOf("", "a"));
        show(StringUtils.lastIndexOf("", null, -1));
        show(StringUtils.lastIndexOf("x", ""));
    }
}
```

## Read the return values line by line

```text
[0]
[-1]
[-1]
[1]
```

The final line is an additional experiment. Changing `StringUtils.lastIndexOf("", "")` to `StringUtils.lastIndexOf("x", "")` gives `1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEqualsIndexOfTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEqualsIndexOfTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceFirst with contrasting Java inputs](/blog/java-api-stringutils-replacefirst/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I checked the objects passed to `show`. `StringUtils.lastIndexOf("", "")` supplied `0` (`Integer`) and `StringUtils.lastIndexOf(" ", "")` supplied `1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.lastIndexOf` on your own data, which input would need a different downstream action from the case returning `0`?
