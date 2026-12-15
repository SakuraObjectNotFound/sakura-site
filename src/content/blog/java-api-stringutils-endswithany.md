---
title: "Testing StringUtils.endsWithAny with contrasting Java inputs"
description: "Save a seat for null at the test table. In Apache Commons Lang 3.17.0, StringUtils.endsWithAny(\"abcXYZ\", \"\") returns true and StringUtils.endsWithAny(\"abcXYZ\", (CharSequence[]) null) returns false."
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "null 也来参加测试了，给它留个座。用 Apache Commons Lang 3.17.0 试一次，StringUtils.endsWithAny(\"abcXYZ\", \"\") 得到 true，StringUtils.endsWithAny(\"abcXYZ\", (CharSequence[]) null) 得到 false。"
---

`StringUtils.endsWithAny("abcXYZ", "")` yields `true` and `StringUtils.endsWithAny("abcXYZ", (CharSequence[]) null)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.endsWithAny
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
        show(StringUtils.endsWithAny("abcXYZ", ""));
        show(StringUtils.endsWithAny("abcXYZ", (CharSequence[]) null));
        show(StringUtils.endsWithAny("abcXYZ", "def", "XYZ"));
        show(StringUtils.endsWithAny("abcXYZx", ""));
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

The final line is an additional experiment. Changing `StringUtils.endsWithAny("abcXYZ", "")` to `StringUtils.endsWithAny("abcXYZx", "")` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsStartsEndsWithTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsStartsEndsWithTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.appendIfMissingIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-appendifmissingignorecase/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

An empty suffix is still a candidate and `"abcXYZ"` matches it. With `(CharSequence[]) null` there is no candidate at all. Parsing a missing configuration value as `[""]` could let every non-null string through.

## A question to consider

A lone comma in the configuration produces two empty suffixes. Which filenames would the validator accept, and where would you filter the empty entries?
