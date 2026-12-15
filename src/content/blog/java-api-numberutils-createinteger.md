---
title: "Testing NumberUtils.createInteger with contrasting Java inputs"
description: "Cover the results and test your muscle memory. In Apache Commons Lang 3.17.0, NumberUtils.createInteger(\"+0xF\") returns 15 and NumberUtils.createInteger(\"12345\") returns 12345."
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "先遮住等号右边，考考肌肉记忆。用 Apache Commons Lang 3.17.0 试一次，NumberUtils.createInteger(\"+0xF\") 得到 15，NumberUtils.createInteger(\"12345\") 得到 12345。"
---

`NumberUtils.createInteger("+0xF")` yields `15` and `NumberUtils.createInteger("12345")` yields `12345`. Run both calls again after upgrading the library and check the results against this pair.

## Run NumberUtils.createInteger
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.math.NumberUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(NumberUtils.createInteger("+0xF"));
        show(NumberUtils.createInteger("12345"));
    }
}
```

## Read the return values line by line

```text
[15]
[12345]
```

## Sources and further reading
- [2024 · Apache Commons Lang · NumberUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/math/NumberUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

`NumberUtils.createInteger("+0xF")` returned `15`. When I tried `NumberUtils.createInteger("x")`, it threw `NumberFormatException`. A guard on the return value would never run in that case. I would keep a separate `assertThrows` test for this input.

## A question to consider

When you use `NumberUtils.createInteger` on your own data, which input would need a different downstream action from the case returning `15`?
