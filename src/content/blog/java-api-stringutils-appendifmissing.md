---
title: "Testing StringUtils.appendIfMissing with contrasting Java inputs"
description: "Spot the null. Is it coming or going? In Apache Commons Lang 3.17.0, StringUtils.appendIfMissing(\"\", \"xyz\") returns xyz and StringUtils.appendIfMissing(\"abc\", null) returns abc."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "有个 null 混在队伍里，猜猜它站在哪一头。用 Apache Commons Lang 3.17.0 试一次，StringUtils.appendIfMissing(\"\", \"xyz\") 得到 xyz，StringUtils.appendIfMissing(\"abc\", null) 得到 abc。"
---

`StringUtils.appendIfMissing("", "xyz")` yields `xyz` and `StringUtils.appendIfMissing("abc", null)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.appendIfMissing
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
        show(StringUtils.appendIfMissing("", "xyz"));
        show(StringUtils.appendIfMissing("abc", null));
        show(StringUtils.appendIfMissing("abc", "xyz"));
        show(StringUtils.appendIfMissing("x", "xyz"));
    }
}
```

## Read the return values line by line

```text
[xyz]
[abc]
[abcxyz]
[xxyz]
```

The final line is an additional experiment. Changing `StringUtils.appendIfMissing("", "xyz")` to `StringUtils.appendIfMissing("x", "xyz")` gives `xxyz`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceChars with contrasting Java inputs](/blog/java-api-stringutils-replacechars/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`StringUtils.appendIfMissing("", "xyz")` returns `"xyz"` of length 3. Compare `StringUtils.appendIfMissing("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.appendIfMissing` on your own data, which input would need a different downstream action from the case returning `xyz`?
