---
title: "Testing ArrayUtils.insert with contrasting Java inputs"
description: "One guest arrived without quotation marks. Meet null. In Apache Commons Lang 3.17.0, ArrayUtils.insert(0, new int[0], null) returns [] and ArrayUtils.insert(42, (int[]) null, null) returns null."
pubDate: 2026-03-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Lang"]
featured: false
draft: false
summaryZh: "测试数据来了位连引号都不带的客人，null。用 Apache Commons Lang 3.17.0 试一次，ArrayUtils.insert(0, new int[0], null) 得到 []，ArrayUtils.insert(42, (int[]) null, null) 得到 null。"
---

`ArrayUtils.insert(0, new int[0], null)` yields `[]` and `ArrayUtils.insert(42, (int[]) null, null)` yields `null`. Run both calls again after upgrading the library and check the results against this pair.

## Run ArrayUtils.insert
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
        show(ArrayUtils.insert(0, new int[0], null));
        show(ArrayUtils.insert(42, (int[]) null, null));
        show(ArrayUtils.insert(42, (short[]) null, null));
    }
}
```

## Read the return values line by line

```text
[[]]
[null]
[null]
```

## Sources and further reading
- [2024 · Apache Commons Lang · ArrayUtilsInsertTest.java](https://github.com/apache/commons-lang/blob/rel/commons-lang-3.17.0/src/test/java/org/apache/commons/lang3/ArrayUtilsInsertTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [Testing ArrayUtils.addAll with contrasting Java inputs](/blog/java-api-arrayutils-addall/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I would keep separate assertions for `ArrayUtils.insert(0, new int[0], null)` and `ArrayUtils.insert(0, (int[]) null, null)`. They return `[]` and `null`, respectively. Substituting a default for a null reference in the log would make it harder to recover the result of `ArrayUtils.insert`.

## A question to consider

When you use `ArrayUtils.insert` on your own data, which input would need a different downstream action from the case returning `[]`?
