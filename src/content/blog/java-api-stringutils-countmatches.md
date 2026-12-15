---
title: "Testing StringUtils.countMatches with contrasting Java inputs"
description: "A boundary case hiding between two quotation marks. In Apache Commons Lang 3.17.0, StringUtils.countMatches(\"\", \"\") returns 0 and StringUtils.countMatches(\"abba\", \"a\") returns 2."
pubDate: 2026-10-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.countMatches(\"\", \"\") 得到 0，StringUtils.countMatches(\"abba\", \"a\") 得到 2。"
---

`StringUtils.countMatches("", "")` yields `0` and `StringUtils.countMatches("abba", "a")` yields `2`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.countMatches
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
        show(StringUtils.countMatches("", ""));
        show(StringUtils.countMatches("abba", "a"));
        show(StringUtils.countMatches("abba", "ab"));
        show(StringUtils.countMatches("x", ""));
    }
}
```

## Read the return values line by line

```text
[0]
[2]
[1]
[0]
```

The final line is an additional experiment. Changing `StringUtils.countMatches("", "")` to `StringUtils.countMatches("x", "")` gives `0`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsSubstringTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsSubstringTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.rotate with contrasting Java inputs](/blog/java-api-stringutils-rotate/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I checked the objects passed to `show`. `StringUtils.countMatches("abba", "a")` supplied `2` (`Integer`) and `StringUtils.countMatches("ab", "")` supplied `0` (`Integer`). I would verify both values before converting them to the field type used by the application.

## A question to consider

When you use `StringUtils.countMatches` on your own data, which input would need a different downstream action from the case returning `0`?
