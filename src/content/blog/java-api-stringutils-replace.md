---
title: "Testing StringUtils.replace with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.replace(\"FOO\", \"F\", null) returns FOO and StringUtils.replace(\"\", null, null) returns \"\". Here comes null. Which side of the call gets it?"
pubDate: 2026-07-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.replace(\"FOO\", \"F\", null) 得到 FOO，StringUtils.replace(\"\", null, null) 得到 \"\"。轮到 null 露面，先看看哪边接住了它。"
---

`StringUtils.replace("FOO", "F", null)` yields `FOO` and `StringUtils.replace("", null, null)` yields `""`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.replace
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
        show(StringUtils.replace("FOO", "F", null));
        show(StringUtils.replace("", null, null));
        show(StringUtils.replace(null, null, null));
        show(StringUtils.replace("FOOx", "F", null));
    }
}
```

## Read the return values line by line

```text
[FOO]
[]
[null]
[FOOx]
```

The final line is an additional experiment. Changing `StringUtils.replace("FOO", "F", null)` to `StringUtils.replace("FOOx", "F", null)` gives `FOOx`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.substring with contrasting Java inputs](/blog/java-api-stringutils-substring/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

`StringUtils.replace("FOO", "F", null)` returns `"FOO"` of length 3. Compare `StringUtils.replace("", "F", null)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.replace` on your own data, which input would need a different downstream action from the case returning `FOO`?
