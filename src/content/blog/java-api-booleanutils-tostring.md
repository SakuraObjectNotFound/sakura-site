---
title: "Testing BooleanUtils.toString with contrasting Java inputs"
description: "Take a family photo for the next library upgrade. In Apache Commons Lang 3.17.0, BooleanUtils.toString(true, \"Y\", \"N\") returns Y and BooleanUtils.toString(false, \"Y\", \"N\") returns N."
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "给旧代码留张合影，升级后照着认人。用 Apache Commons Lang 3.17.0 试一次，BooleanUtils.toString(true, \"Y\", \"N\") 得到 Y，BooleanUtils.toString(false, \"Y\", \"N\") 得到 N。"
---

`BooleanUtils.toString(true, "Y", "N")` yields `Y` and `BooleanUtils.toString(false, "Y", "N")` yields `N`. Run both calls again after upgrading the library and check the results against this pair.

## Run BooleanUtils.toString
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
        show(BooleanUtils.toString(true, "Y", "N"));
        show(BooleanUtils.toString(false, "Y", "N"));
        show(BooleanUtils.toString(null, "Y", "N", "U"));
        show(BooleanUtils.toString(true, "Yx", "N"));
    }
}
```

## Read the return values line by line

```text
[Y]
[N]
[U]
[Yx]
```

The final line is an additional experiment. Changing `BooleanUtils.toString(true, "Y", "N")` to `BooleanUtils.toString(true, "Yx", "N")` gives `Yx`.

## Sources and further reading
- [2024 · Apache Commons Lang · BooleanUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/BooleanUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing BooleanUtils.xor with contrasting Java inputs](/blog/java-api-booleanutils-xor/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

`BooleanUtils.toString(true, "Y", "N")` returns `"Y"` of length 1. Compare `BooleanUtils.toString(true, "", "N")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `BooleanUtils.toString` on your own data, which input would need a different downstream action from the case returning `Y`?
