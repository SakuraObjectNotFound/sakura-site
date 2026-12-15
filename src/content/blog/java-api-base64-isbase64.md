---
title: "Testing Base64.isBase64 with contrasting Java inputs"
description: "Even a familiar helper deserves a two-question pop quiz. In Apache Commons Codec 1.17.1, Base64.isBase64(new byte[] { 0 }) returns false and Base64.isBase64(new byte[] { 'A' }) returns true."
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "再熟悉的工具方法，也值得出两道口算题。用 Apache Commons Codec 1.17.1 试一次，Base64.isBase64(new byte[] { 0 }) 得到 false，Base64.isBase64(new byte[] { 'A' }) 得到 true。"
---

`Base64.isBase64(new byte[] { 0 })` yields `false` and `Base64.isBase64(new byte[] { 'A' })` yields `true`. Run both calls again after upgrading the library and check the results against this pair.

## Run Base64.isBase64
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Base64;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Base64.isBase64(new byte[] { 0 }));
        show(Base64.isBase64(new byte[] { 'A' }));
        show(Base64.isBase64(new byte[] { 'A', 'Z', 'a' }));
        show(Base64.isBase64(new byte[] { 'X' }));
    }
}
```

## Read the return values line by line

```text
[false]
[true]
[true]
[true]
```

The final line is an additional experiment. Changing `Base64.isBase64(new byte[] { 'A' })` to `Base64.isBase64(new byte[] { 'X' })` gives `true`.

## Sources and further reading
- [2024 · Apache Commons Codec · Base64Test.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/Base64Test.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

As an `if` condition, `Base64.isBase64(new byte[] { 'A' })` takes the branch and `Base64.isBase64(new byte[] { 1 })` skips it. I would check an observable effect on each path so the test can catch an accidentally inverted condition.

## A question to consider

When you use `Base64.isBase64` on your own data, which input would need a different downstream action from the case returning `false`?
