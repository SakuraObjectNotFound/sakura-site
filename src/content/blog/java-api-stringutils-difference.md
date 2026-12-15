---
title: "Testing StringUtils.difference with contrasting Java inputs"
description: "Here comes null. Which side of the call gets it? In Apache Commons Lang 3.17.0, StringUtils.difference(\"\", \"abc\") returns abc and StringUtils.difference(null, \"i am a robot\") returns i am a robot."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "轮到 null 露面，先看看哪边接住了它。用 Apache Commons Lang 3.17.0 试一次，StringUtils.difference(\"\", \"abc\") 得到 abc，StringUtils.difference(null, \"i am a robot\") 得到 i am a robot。"
---

`StringUtils.difference("", "abc")` yields `abc` and `StringUtils.difference(null, "i am a robot")` yields `i am a robot`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.difference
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
        show(StringUtils.difference("", "abc"));
        show(StringUtils.difference(null, "i am a robot"));
        show(StringUtils.difference("i am a machine", null));
        show(StringUtils.difference("x", "abc"));
    }
}
```

## Read the return values line by line

```text
[abc]
[i am a robot]
[i am a machine]
[abc]
```

The final line is an additional experiment. Changing `StringUtils.difference("", "abc")` to `StringUtils.difference("x", "abc")` gives `abc`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.replaceChars with contrasting Java inputs](/blog/java-api-stringutils-replacechars/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

`StringUtils.difference("", "abc")` returns `"abc"` of length 3. Compare `StringUtils.difference("", "")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.difference` on your own data, which input would need a different downstream action from the case returning `abc`?
