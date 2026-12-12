---
title: "Testing StringUtils.prependIfMissing with contrasting Java inputs"
description: "Trace StringUtils.prependIfMissing in Apache Commons Lang 3.17.0 across 4 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 的 StringUtils.prependIfMissing 按需添加前缀。比较 4 组实际调用，分清返回值怎样随输入改变。"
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
