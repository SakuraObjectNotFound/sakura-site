---
title: "Testing StringUtils.wrap with contrasting Java inputs"
description: "Put the calls side by side and give the signature flashcards a rest. In Apache Commons Lang 3.17.0, StringUtils.wrap(\"ab\", \"x\") returns xabx and StringUtils.wrap(\"ab\", \"'\") returns 'ab'."
pubDate: 2026-06-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "两个调用放到一起，比背签名管用。用 Apache Commons Lang 3.17.0 试一次，StringUtils.wrap(\"ab\", \"x\") 得到 xabx，StringUtils.wrap(\"ab\", \"'\") 得到 'ab'。"
---

`StringUtils.wrap("ab", "x")` yields `xabx` and `StringUtils.wrap("ab", "'")` yields `'ab'`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.wrap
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
        show(StringUtils.wrap("ab", "x"));
        show(StringUtils.wrap("ab", "'"));
        show(StringUtils.wrap("ab", null));
        show(StringUtils.wrap("aba", "x"));
    }
}
```

## Read the return values line by line

```text
[xabx]
['ab']
[ab]
[xabax]
```

The final line is an additional experiment. Changing `StringUtils.wrap("ab", "x")` to `StringUtils.wrap("aba", "x")` gives `xabax`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.defaultIfEmpty with contrasting Java inputs](/blog/java-api-stringutils-defaultifempty/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

`StringUtils.wrap("ab", "x")` returns `"xabx"` of length 4. Compare `StringUtils.wrap("", "x")`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.wrap` on your own data, which input would need a different downstream action from the case returning `xabx`?
