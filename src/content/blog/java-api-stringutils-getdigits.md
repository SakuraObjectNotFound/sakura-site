---
title: "Testing StringUtils.getDigits with contrasting Java inputs"
description: "Two rounds for the same helper. How long does intuition hold up? In Apache Commons Lang 3.17.0, StringUtils.getDigits(\"1000$\") returns 1000 and StringUtils.getDigits(\"(541) 754-3010\") returns 5417543010."
pubDate: 2026-08-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个例子轮番上阵，看看直觉能守住几轮。用 Apache Commons Lang 3.17.0 试一次，StringUtils.getDigits(\"1000$\") 得到 1000，StringUtils.getDigits(\"(541) 754-3010\") 得到 5417543010。"
---

`StringUtils.getDigits("1000$")` yields `1000` and `StringUtils.getDigits("(541) 754-3010")` yields `5417543010`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.getDigits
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
        show(StringUtils.getDigits("1000$"));
        show(StringUtils.getDigits("(541) 754-3010"));
        show(StringUtils.getDigits(""));
        show(StringUtils.getDigits("1000$x"));
    }
}
```

## Read the return values line by line

```text
[1000]
[5417543010]
[]
[1000]
```

The final line is an additional experiment. Changing `StringUtils.getDigits("1000$")` to `StringUtils.getDigits("1000$x")` gives `1000`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.removePattern with contrasting Java inputs](/blog/java-api-stringutils-removepattern/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

`StringUtils.getDigits("1000$x")` returns `"1000"` of length 4. Compare `StringUtils.getDigits("x")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.getDigits` on your own data, which input would need a different downstream action from the case returning `1000`?
