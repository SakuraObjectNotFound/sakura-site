---
title: "Testing BooleanUtils.toBooleanObject with contrasting Java inputs"
description: "Put the calls side by side and give the signature flashcards a rest. In Apache Commons Lang 3.17.0, BooleanUtils.toBooleanObject(1) returns true and BooleanUtils.toBooleanObject(0) returns false."
pubDate: 2026-06-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个调用放到一起，比背签名管用。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toBooleanObject(1) 得到 true，BooleanUtils.toBooleanObject(0) 得到 false。"
---

`BooleanUtils.toBooleanObject(1)` yields `true` and `BooleanUtils.toBooleanObject(0)` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toBooleanObject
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
        show(BooleanUtils.toBooleanObject(1));
        show(BooleanUtils.toBooleanObject(0));
        show(BooleanUtils.toBooleanObject(""));
        show(BooleanUtils.toBooleanObject(2));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[null]
[true]
```

The final line is an additional experiment. Changing `BooleanUtils.toBooleanObject(1)` to `BooleanUtils.toBooleanObject(2)` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.toBoolean with contrasting Java inputs](/blog/java-api-booleanutils-toboolean/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I would keep separate assertions for `BooleanUtils.toBooleanObject("")` and `BooleanUtils.toBooleanObject("0")`. They return `null` and `false`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `BooleanUtils.toBooleanObject`.

## A question to consider

When you use `BooleanUtils.toBooleanObject` on your own data, which input would need a different downstream action from the case returning `true`?
