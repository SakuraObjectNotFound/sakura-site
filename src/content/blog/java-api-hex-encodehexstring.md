---
title: "Testing Hex.encodeHexString with contrasting Java inputs"
description: "Take a family photo for the next library upgrade. In Apache Commons Codec 1.17.1, Hex.encodeHexString(new byte[] { 10 }, true) returns 0a and Hex.encodeHexString(new byte[] { 10 }, false) returns 0A."
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "给旧代码留张合影，升级后照着认人。用 Apache Commons Codec 1.17.1 试一次，Hex.encodeHexString(new byte[] { 10 }, true) 得到 0a，Hex.encodeHexString(new byte[] { 10 }, false) 得到 0A。"
---

`Hex.encodeHexString(new byte[] { 10 }, true)` yields `0a` and `Hex.encodeHexString(new byte[] { 10 }, false)` yields `0A`. Run both calls again after upgrading the library and check the results against this pair.

## Run Hex.encodeHexString
```java
//DEPS commons-codec:commons-codec:1.17.1
import java.util.Arrays;
import org.apache.commons.codec.binary.Hex;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(Hex.encodeHexString(new byte[] { 10 }, true));
        show(Hex.encodeHexString(new byte[] { 10 }, false));
    }
}
```

## Read the return values line by line

```text
[0a]
[0A]
```

## Sources and further reading
- [2024 · Apache Commons Codec · HexTest.java](https://github.com/apache/commons-codec/blob/rel/commons-codec-1.17.1/src/test/java/org/apache/commons/codec/binary/HexTest.java)
- [Fixture credits and licence](/labs/fixture-notices.txt)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I compared `"0A"` from `Hex.encodeHexString(new byte[] { 10 }, false)` with `"00"` from `Hex.encodeHexString(new byte[] { 0 }, false)`. Counting from one, the first difference is at position 2. That is where I would start examining how the input change affected the text.

## A question to consider

When you use `Hex.encodeHexString` on your own data, which input would need a different downstream action from the case returning `0a`?
