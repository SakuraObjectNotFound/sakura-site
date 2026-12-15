---
title: "Testing StringUtils.prependIfMissing with contrasting Java inputs"
description: "Curious about null? Give this helper two chances to explain. In Apache Commons Lang 3.17.0, StringUtils.prependIfMissing(\"\", \"xyz\") returns xyz and StringUtils.prependIfMissing(\"abc\", null) returns abc."
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "看到 null 就绕道？工具类倒可以先试两次。用 Apache Commons Lang 3.17.0 试一次，StringUtils.prependIfMissing(\"\", \"xyz\") 得到 xyz，StringUtils.prependIfMissing(\"abc\", null) 得到 abc。"
---

`StringUtils.prependIfMissing("", "xyz")` yields `xyz` and `StringUtils.prependIfMissing("abc", null)` yields `abc`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.prependIfMissing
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
        show(StringUtils.prependIfMissing("", "xyz"));
        show(StringUtils.prependIfMissing("abc", null));
        show(StringUtils.prependIfMissing("abc", "xyz"));
        show(StringUtils.prependIfMissing("x", "xyz"));
    }
}
```

## Read the return values line by line

```text
[xyz]
[abc]
[xyzabc]
[xyzx]
```

The final line is an additional experiment. Changing `StringUtils.prependIfMissing("", "xyz")` to `StringUtils.prependIfMissing("x", "xyz")` gives `xyzx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.wrap with contrasting Java inputs](/blog/java-api-stringutils-wrap/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`StringUtils.prependIfMissing("", "xyz")` returns `"xyz"` of length 3. Compare `StringUtils.prependIfMissing("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.prependIfMissing` on your own data, which input would need a different downstream action from the case returning `xyz`?
