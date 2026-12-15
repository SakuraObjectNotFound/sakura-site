---
title: "Logging byte flags as fixed-width hex"
description: "Even a byte has a dress code. Keep both hex digits. Status codes below sixteen still need two digits for a byte-aligned log diff."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "一个字节换成十六进制，前导零也要穿戴整齐。状态码低于 16 时也要写两位，日志比较器才能按字节对齐。"
---

Archive date 2026-12-08. First published on 2026-12-12.

Status codes below sixteen still need two digits for a byte-aligned log diff.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","15","255"}) {
            System.out.println(HexFormat.of().toHexDigits((byte)Integer.parseInt(s)));
        }
    }
}
```

## Check the output

```text
00
0f
ff
```

## Two byte pairs that both print as 123

A device log contains 123. A colleague reads the first byte as 1 and I read it as 12. We can both produce a matching sender. The log discarded a boundary we needed for reconstruction.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var hex = HexFormat.of();
for (byte[] b : new byte[][]{{1, 0x23}, {0x12, 3}, {0, -1}}) {
    String loose = Integer.toHexString(b[0] & 255)
        + Integer.toHexString(b[1] & 255);
    String fixed = hex.formatHex(b);
    System.out.println(loose + " " + fixed + " "
        + Arrays.equals(b, hex.parseHex(fixed)));
}
```

**Additional output**

```text
123 0123 true
123 1203 true
0ff 00ff true
```

At fixed width the first pair starts with 01 and the second with 12. The final pair reveals another detail. Masking with 255 keeps the low eight bits but reserves no space for a leading zero. Value range and printed width require separate checks.

My replay test checks both double-length output and byte equality after parsing. A length-only test would happily accept a packet with its two bytes reversed.

## Sources and further reading

- [Java SE 17 · HexFormat](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HexFormat.html)
- [Counting switches in a bit mask](/blog/java-workshop-bit-count/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Trailing zeros in monetary map keys](/blog/java-workshop-money-key/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

A byte cast retains the low eight bits. Validate out-of-range protocol inputs before casting.

## A question to consider

One log writes f and another writes 0f. Where does a missing zero create ambiguity when several bytes are joined?
