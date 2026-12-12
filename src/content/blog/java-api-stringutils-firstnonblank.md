---
title: "Testing StringUtils.firstNonBlank with contrasting Java inputs"
description: "Trace StringUtils.firstNonBlank in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.firstNonBlank 选择第一个有可见内容的字段。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
