---
title: "Testing WordUtils.abbreviate with contrasting Java inputs"
description: "A boundary case hiding between two quotation marks. In Apache Commons Text 1.13.0, WordUtils.abbreviate(\"0123456789\", 0, 5, \"\") returns 01234 and WordUtils.abbreviate(\"0123456789\", 0, -1, \"\") returns 0123456789."
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
summaryZh: "两枚引号中间，藏着一个值得测的边界。用 Apache Commons Text 1.13.0 试一次，WordUtils.abbreviate(\"0123456789\", 0, 5, \"\") 得到 01234，WordUtils.abbreviate(\"0123456789\", 0, -1, \"\") 得到 0123456789。"
---

`WordUtils.abbreviate("0123456789", 0, 5, "")` yields `01234` and `WordUtils.abbreviate("0123456789", 0, -1, "")` yields `0123456789`. Run both calls again after upgrading the library and check the results against this pair.

## Run WordUtils.abbreviate
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.WordUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(WordUtils.abbreviate("0123456789", 0, 5, ""));
        show(WordUtils.abbreviate("0123456789", 0, -1, ""));
        show(WordUtils.abbreviate("012 3456789", 2, 5, ""));
        show(WordUtils.abbreviate("123456790", 0, 5, ""));
    }
}
```

## Read the return values line by line

```text
[01234]
[0123456789]
[012]
[12345]
```

The final line is an additional experiment. Changing `WordUtils.abbreviate("0123456789", 0, 5, "")` to `WordUtils.abbreviate("123456790", 0, 5, "")` gives `12345`.

## Sources and further reading
- [2024 · Apache Commons Text · WordUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/WordUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing WordUtils.capitalize with contrasting Java inputs](/blog/java-api-wordutils-capitalize/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

I compared `"01234"` from `WordUtils.abbreviate("0123456789", 0, 5, "")` with `"0123456789"` from `WordUtils.abbreviate("0123456789", 0, -1, "")`. Counting from one, the first difference is at position 6. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `WordUtils.abbreviate` on your own data, which input would need a different downstream action from the case returning `01234`?
