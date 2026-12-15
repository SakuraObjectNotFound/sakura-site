---
title: "Testing StringUtils.rotate with contrasting Java inputs"
description: "In Apache Commons Lang 3.17.0, StringUtils.rotate(\"abcdefg\", 9) returns fgabcde and StringUtils.rotate(\"abcdefg\", 0) returns abcdefg. Put the calls side by side and give the signature flashcards a rest."
pubDate: 2026-10-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "用 Apache Commons Lang 3.17.0 试一次，StringUtils.rotate(\"abcdefg\", 9) 得到 fgabcde，StringUtils.rotate(\"abcdefg\", 0) 得到 abcdefg。两个调用放到一起，比背签名管用。"
---

`StringUtils.rotate("abcdefg", 9)` yields `fgabcde` and `StringUtils.rotate("abcdefg", 0)` yields `abcdefg`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.rotate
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
        show(StringUtils.rotate("abcdefg", 9));
        show(StringUtils.rotate("abcdefg", 0));
        show(StringUtils.rotate("abcdefg", 17));
        show(StringUtils.rotate("abcdefgx", 9));
    }
}
```

## Read the return values line by line

```text
[fgabcde]
[abcdefg]
[efgabcd]
[xabcdefg]
```

The final line is an additional experiment. Changing `StringUtils.rotate("abcdefg", 9)` to `StringUtils.rotate("abcdefgx", 9)` gives `xabcdefg`.

## Sources and further reading
- [2024 · Apache Commons Lang · StringUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.substringAfter with contrasting Java inputs](/blog/java-api-stringutils-substringafter/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

`StringUtils.rotate("abcdefg", 9)` returns `"fgabcde"` of length 7. Compare `StringUtils.rotate("", 9)`, which returns `""` of length 0. Printing brackets around each value and checking `length()` makes whitespace easier to spot.

## A question to consider

When you use `StringUtils.rotate` on your own data, which input would need a different downstream action from the case returning `fgabcde`?
