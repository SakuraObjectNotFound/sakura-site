---
title: "Testing BooleanUtils.toStringOnOff with contrasting Java inputs"
description: "Two inputs finish the story the method name started. In Apache Commons Lang 3.17.0, BooleanUtils.toStringOnOff(true) returns on and BooleanUtils.toStringOnOff(false) returns off."
pubDate: 2026-04-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "方法名没讲完的故事，让两个输入接着讲。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toStringOnOff(true) 得到 on，BooleanUtils.toStringOnOff(false) 得到 off。"
---

`BooleanUtils.toStringOnOff(true)` yields `on` and `BooleanUtils.toStringOnOff(false)` yields `off`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toStringOnOff
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.BooleanUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(BooleanUtils.toStringOnOff(true));
        show(BooleanUtils.toStringOnOff(false));
        show(BooleanUtils.toStringOnOff(null));
    }
}
```

## Read the return values line by line

```text
[on]
[off]
[null]
```

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toStringTrueFalse with contrasting Java inputs](/blog/java-api-booleanutils-tostringtruefalse/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I would keep separate assertions for `BooleanUtils.toStringOnOff(true)` and `BooleanUtils.toStringOnOff(null)`. They return `"on"` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `BooleanUtils.toStringOnOff`.

## A question to consider

When you use `BooleanUtils.toStringOnOff` on your own data, which input would need a different downstream action from the case returning `on`?
