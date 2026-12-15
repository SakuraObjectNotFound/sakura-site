---
title: "Sizing a padded Base64 field"
description: "The trailing equals signs need seats too. A fixed-width export stores Base64 text. Account for three-byte groups and padding before choosing the width."
pubDate: 2026-07-14
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "末尾那两个等号也要坐车，字段宽度留够了吗？固定宽度导出字段存入 Base64 前要考虑三字节分组和填充。"
---

Archive date 2026-07-14. First published on 2026-12-12.

A fixed-width export stores Base64 text. Account for three-byte groups and padding before choosing the width.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"A","ABC","ABCD"}) {
            System.out.println(Base64.getEncoder().encodeToString(s.getBytes(StandardCharsets.UTF_8)).length());
        }
    }
}
```

## Check the output

```text
4
4
8
```

## One extra letter takes four more slots

An export column allows eight ASCII characters for an encoded thumbnail fragment. ABCDEF fits, yet three Chinese characters overflow it. Printing the byte count beside the encoding lets me see exactly which boundary I crossed.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
for (String s : new String[]{"A", "AB", "ABC", "ABCDEF", "一二三"}) {
    byte[] raw = s.getBytes(StandardCharsets.UTF_8);
    String b = Base64.getEncoder().encodeToString(raw);
    int pad = b.endsWith("==") ? 2 : b.endsWith("=") ? 1 : 0;
    System.out.println(raw.length + " " + b + " " + (b.length()/4*3-pad));
}
```

**Additional output**

```text
1 QQ== 1
2 QUI= 2
3 QUJD 3
6 QUJDREVG 6
9 5LiA5LqM5LiJ 9
```

Each quartet stands for at most three bytes. The final padding count tells us how many are missing. Two quartets buy six bytes. Each character in the last example needs three UTF-8 bytes, so it needs another quartet. Counting padding recovers a length only for an already valid encoding.

I test payloads of five, six and seven bytes, expecting widths of eight, eight and twelve. If the field includes a prefix, subtract its width before counting how many complete quartets fit.

## Sources and further reading

- [Java SE 17 · Base64](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Base64.html)
- [Counting supplementary characters in Java](/blog/java-workshop-codepoints/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Wrapping a cursor backwards in a ring buffer](/blog/java-workshop-floor-slot/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Removing padding or inserting line breaks changes the length contract.

## A question to consider

One byte and two bytes both encode to four characters. How does the trailing padding distinguish them?
