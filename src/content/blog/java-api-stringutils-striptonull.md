---
title: "Testing StringUtils.stripToNull with contrasting Java inputs"
description: "A boundary case hiding between two quotation marks. In Apache Commons Lang 3.17.0, StringUtils.stripToNull(\"  ab c  \") returns ab c and StringUtils.stripToNull(\"\") returns null."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Lang 3.17.0 试一次，StringUtils.stripToNull(\"  ab c  \") 得到 ab c，StringUtils.stripToNull(\"\") 得到 null。"
---

`StringUtils.stripToNull("  ab c  ")` yields `ab c` and `StringUtils.stripToNull("")` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.stripToNull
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
        show(StringUtils.stripToNull("  ab c  "));
        show(StringUtils.stripToNull(""));
        show(StringUtils.stripToNull("        "));
        show(StringUtils.stripToNull("  ab c  x"));
    }
}
```

## Read the return values line by line

```text
[ab c]
[null]
[null]
[ab c  x]
```

The final line is an additional experiment. Changing `StringUtils.stripToNull("  ab c  ")` to `StringUtils.stripToNull("  ab c  x")` gives `ab c  x`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTrimStripTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTrimStripTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.endsWithIgnoreCase with contrasting Java inputs](/blog/java-api-stringutils-endswithignorecase/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I would keep separate assertions for `StringUtils.stripToNull("")` and `StringUtils.stripToNull("é")`. They return `null` and `"é"`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `StringUtils.stripToNull`.

## A question to consider

When you use `StringUtils.stripToNull` on your own data, which input would need a different downstream action from the case returning `ab c`?
