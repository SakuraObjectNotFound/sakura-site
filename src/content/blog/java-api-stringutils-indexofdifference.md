---
title: "Testing StringUtils.indexOfDifference with contrasting Java inputs"
description: "Today’s special guest goes by the name of null. In Apache Commons Lang 3.17.0, StringUtils.indexOfDifference(\"abc\") returns -1 and StringUtils.indexOfDifference(\"\", null) returns 0."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "这组调用有位特殊嘉宾，名字就叫 null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.indexOfDifference(\"abc\") 得到 -1，StringUtils.indexOfDifference(\"\", null) 得到 0。"
---

`StringUtils.indexOfDifference("abc")` yields `-1` and `StringUtils.indexOfDifference("", null)` yields `0`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.indexOfDifference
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
        show(StringUtils.indexOfDifference("abc"));
        show(StringUtils.indexOfDifference("", null));
        show(StringUtils.indexOfDifference("abc", "a"));
        show(StringUtils.indexOfDifference("abca"));
    }
}
```

## Read the return values line by line

```text
[-1]
[0]
[1]
[-1]
```

The final line is an additional experiment. Changing `StringUtils.indexOfDifference("abc")` to `StringUtils.indexOfDifference("abca")` gives `-1`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.stripToNull with contrasting Java inputs](/blog/java-api-stringutils-striptonull/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I checked the objects passed to `show`. `StringUtils.indexOfDifference("", null)` supplied `0` (`Integer`) and `StringUtils.indexOfDifference("")` supplied `-1` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.indexOfDifference` on your own data, which input would need a different downstream action from the case returning `-1`?
