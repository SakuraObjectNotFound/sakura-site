---
title: "Testing StringUtils.join with contrasting Java inputs"
description: "Trace StringUtils.join in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.join 组合多个字段为单个文本。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
