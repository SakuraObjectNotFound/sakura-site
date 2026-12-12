---
title: "Testing Hex.encodeHexString with contrasting Java inputs"
description: "Trace Hex.encodeHexString in Apache Commons Codec 1.17.1 across 2 concrete calls. Compare the observed results and keep the most informative input as a regression check."
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Codec"]
featured: false
draft: false
summaryZh: "用 Apache Commons Codec 1.17.1 的 Hex.encodeHexString 将字节显示为十六进制。比较 2 组实际调用，分清返回值怎样随输入改变。"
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
