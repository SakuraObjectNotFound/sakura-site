---
title: "Testing StringUtils.join with contrasting Java inputs"
description: "Here comes null. Which side of the call gets it? In Apache Commons Lang 3.17.0, StringUtils.join(null, \"\", \"a\") returns a and StringUtils.join(\"a\", \"b\", \"c\") returns abc."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，StringUtils.join(null, \"\", \"a\") 得到 a，StringUtils.join(\"a\", \"b\", \"c\") 得到 abc。"
---

`StringUtils.join(null, "", "a")` yields `a` and `StringUtils.join("a", "b", "c")` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.join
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
        show(StringUtils.join(null, "", "a"));
        show(StringUtils.join("a", "b", "c"));
        show(StringUtils.join((Object[]) null));
        show(StringUtils.join(null, "x", "a"));
    }
}
```

## Read the return values line by line

```text
[a]
[abc]
[null]
[xa]
```

The final line is an additional experiment. Changing `StringUtils.join(null, "", "a")` to `StringUtils.join(null, "x", "a")` gives `xa`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.isAlpha with contrasting Java inputs](/blog/java-api-stringutils-isalpha/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

The first call passes three elements. The first element is `null` and the joined string is `"a"`. The third call passes a null array and returns `null`. The array cast makes it clear which case the caller intended.

## A question to consider

Replace the third call with `StringUtils.join(new Object[]{null})`. Would you expect an empty string or a null reference?
