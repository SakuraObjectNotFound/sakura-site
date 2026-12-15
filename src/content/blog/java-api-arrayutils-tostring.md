---
title: "Testing ArrayUtils.toString with contrasting Java inputs"
description: "One guest arrived without quotation marks. Meet null. In Apache Commons Lang 3.17.0, ArrayUtils.toString(null) returns {} and ArrayUtils.toString(new String[]{\"pink\", \"blue\"}) returns {pink,blue}."
pubDate: 2026-09-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.toString(null) 得到 {}，ArrayUtils.toString(new String[]{\"pink\", \"blue\"}) 得到 {pink,blue}。"
---

`ArrayUtils.toString(null)` yields `{}` and `ArrayUtils.toString(new String[]{"pink", "blue"})` yields `{pink,blue}`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.toString
```java
//DEPS org.apache.commons:commons-lang3:3.17.0
import java.util.Arrays;
import org.apache.commons.lang3.ArrayUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(ArrayUtils.toString(null));
        show(ArrayUtils.toString(new String[]{"pink", "blue"}));
        show(ArrayUtils.toString(new String[]{"pink", "blue"}, "<empty>"));
        show(ArrayUtils.toString(new String[]{"pinkx", "blue"}));
    }
}
```

## Read the return values line by line

```text
[{}]
[{pink,blue}]
[{pink,blue}]
[{pinkx,blue}]
```

The final line is an additional experiment. Changing `ArrayUtils.toString(new String[]{"pink", "blue"})` to `ArrayUtils.toString(new String[]{"pinkx", "blue"})` gives `{pinkx,blue}`.

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArrayUtils.toPrimitive with contrasting Java inputs](/blog/java-api-arrayutils-toprimitive/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I compared `"{pink,blue}"` from `ArrayUtils.toString(new String[]{"pink", "blue"})` with `"{,blue}"` from `ArrayUtils.toString(new String[]{"", "blue"})`. Counting from one, the first difference is at position 2. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `ArrayUtils.toString` on your own data, which input would need a different downstream action from the case returning `{}`?
