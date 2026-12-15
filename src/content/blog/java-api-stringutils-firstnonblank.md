---
title: "Testing StringUtils.firstNonBlank with contrasting Java inputs"
description: "One guest arrived without quotation marks. Meet null. In Apache Commons Lang 3.17.0, StringUtils.firstNonBlank(\"abc\") returns abc and StringUtils.firstNonBlank(null, \"a\") returns a."
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，StringUtils.firstNonBlank(\"abc\") 得到 abc，StringUtils.firstNonBlank(null, \"a\") 得到 a。"
---

`StringUtils.firstNonBlank("abc")` yields `abc` and `StringUtils.firstNonBlank(null, "a")` yields `a`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.firstNonBlank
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
        show(StringUtils.firstNonBlank("abc"));
        show(StringUtils.firstNonBlank(null, "a"));
        show(StringUtils.firstNonBlank(null, "zz"));
        show(StringUtils.firstNonBlank("abca"));
    }
}
```

## Read the return values line by line

```text
[abc]
[a]
[zz]
[abca]
```

The final line is an additional experiment. Changing `StringUtils.firstNonBlank("abc")` to `StringUtils.firstNonBlank("abca")` gives `abca`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsEmptyBlankTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsEmptyBlankTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.removeAll with contrasting Java inputs](/blog/java-api-stringutils-removeall/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I would keep separate assertions for `StringUtils.firstNonBlank(null, "a")` and `StringUtils.firstNonBlank(null, "")`. They return `"a"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `StringUtils.firstNonBlank`.

## A question to consider

When you use `StringUtils.firstNonBlank` on your own data, which input would need a different downstream action from the case returning `abc`?
