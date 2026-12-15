---
title: "Testing StringUtils.equals with contrasting Java inputs"
description: "In Apache Commons Codec 1.17.1, StringUtils.equals(null, null) returns true and StringUtils.equals(null, \"abc\") returns false. Give null a rehearsal before it turns up in production."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "用 Apache Commons Codec 1.17.1 试一次，StringUtils.equals(null, null) 得到 true，StringUtils.equals(null, \"abc\") 得到 false。空值怎么处理？先让 null 在样例里走一趟。"
---

`StringUtils.equals(null, null)` yields `true` and `StringUtils.equals(null, "abc")` yields `false`. Run both calls again after upgrading the library and check the results against this pair.

## Run StringUtils.equals
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.StringUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringUtils.equals(null, null));
        show(StringUtils.equals(null, "abc"));
        show(StringUtils.equals("abcd", "abc"));
        show(StringUtils.equals(null, "abca"));
    }
}
```

## Read the return values line by line

```text
[true]
[false]
[false]
[false]
```

The final line is an additional experiment. Changing `StringUtils.equals(null, "abc")` to `StringUtils.equals(null, "abca")` gives `false`.

## Sources and further reading
- [2024 · Apache Commons Codec · StringUtilsTest.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/StringUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing StringUtils.indexOfDifference with contrasting Java inputs](/blog/java-api-stringutils-indexofdifference/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

As an `if` condition, `StringUtils.equals(null, null)` takes the branch and `StringUtils.equals(null, "")` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `StringUtils.equals` on your own data, which input would need a different downstream action from the case returning `true`?
