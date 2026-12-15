---
title: "Logging byte flags as fixed-width hex"
description: "Even a byte has a dress code. Keep both hex digits. Status codes below sixteen still need two digits for a byte-aligned log diff."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Trailing zeros in monetary map keys](/blog/java-workshop-money-key/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

A byte cast retains the low eight bits. Validate out-of-range protocol inputs before casting.

## A question to consider

One log writes f and another writes 0f. Where does a missing zero create ambiguity when several bytes are joined?
