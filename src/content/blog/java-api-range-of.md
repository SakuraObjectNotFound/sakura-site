---
title: "Testing Range.of with contrasting Java inputs"
description: "An open-book quiz with the answer beside each call. In Apache Commons Lang 3.17.0, Range.of(-20, -10).toString() returns [-20..-10] and Range.of(-20d, -10d).toString() returns [-20.0..-10.0]."
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "这道题允许开卷，答案就在调用旁边。用 Apache Commons Lang 3.17.0 试一次，Range.of(-20, -10).toString() 得到 [-20..-10]，Range.of(-20d, -10d).toString() 得到 [-20.0..-10.0]。"
---

`Range.of(-20, -10).toString()` yields `[-20..-10]` and `Range.of(-20d, -10d).toString()` yields `[-20.0..-10.0]`. Run both calls again after upgrading the library and check the results against this pair.

## Run Range.of
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.Range;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Range.of(-20, -10).toString());
        show(Range.of(-20d, -10d).toString());
    }
}
```

## Read the return values line by line

```text
[[-20..-10]]
[[-20.0..-10.0]]
```

## Sources and further reading
- [2024 · Apache Commons Lang · LongRangeTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/LongRangeTest.java)
- [2024 · Apache Commons Lang · DoubleRangeTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/DoubleRangeTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I compared `"[-20..-10]"` from `Range.of(-20, -10).toString()` with `"[-10..0]"` from `Range.of(-0, -10).toString()`. Counting from one, the first difference is at position 3. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `Range.of` on your own data, which input would need a different downstream action from the case returning `[-20..-10]`?
