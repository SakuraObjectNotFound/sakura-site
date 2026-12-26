---
title: "Reading a four-byte device record in Java"
description: "Cross-check fixed-width logs, flags, unsigned IDs and Base64 length on one sequence of bytes."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
summaryZh: "用定宽日志、位计数、无符号编号与 Base64 长度交叉核对同一组字节。"
---

A device sends `80 00 FF 01`. Each pair of hexadecimal digits records one byte. The first pair, `80`, is `10000000` in binary. Only one of eight switches is on. The last pair, `01`, gives version 1.

The middle pair of bytes `00 FF` holds the ID. The high byte comes first, a convention called big-endian. A byte has 256 possible values, so each step in the high byte adds 256. `FF` is 15 × 16 + 15 = 255. The ID is 0 × 256 + 255 = 255. Swap the bytes and it becomes 255 × 256 + 0 = 65280. The switches stay put and the full message still occupies eight characters in standard padded Base64.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-workshop-hex-log`, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-workshop-hex-log"></span>

## Two byte pairs that both print as 123

A device log contains 123. A colleague reads the first byte as 1 and I read it as 12. We can both produce a matching sender. The log discarded a boundary we needed for reconstruction.

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","15","255"}) {
            System.out.println(HexFormat.of().toHexDigits((byte)Integer.parseInt(s)));
        }

        var hex = HexFormat.of();
        for (byte[] b : new byte[][]{{1, 0x23}, {0x12, 3}, {0, -1}}) {
            String loose = Integer.toHexString(b[0] & 255)
                + Integer.toHexString(b[1] & 255);
            String fixed = hex.formatHex(b);
            System.out.println(loose + " " + fixed + " "
                + Arrays.equals(b, hex.parseHex(fixed)));
        }
    }
}
```

```text
00
0f
ff
123 0123 true
123 1203 true
0ff 00ff true
```

At fixed width the first pair starts with 01 and the second with 12. The final pair reveals another detail. Masking with 255 keeps the low eight bits but reserves no space for a leading zero. Value range and printed width require separate checks.

My replay test checks both double-length output and byte equality after parsing. A length-only test would happily accept a packet with its two bytes reversed.

Complete example · `java-workshop-hex-log/Demo.java`

<span id="case-java-workshop-bit-count"></span>

## How one switch becomes twenty-five

A device sends a single byte, hexadecimal 80. One logger feeds the received byte directly to the counter. Another widens it as unsigned first. Both engineers insist they read the same byte. They did.

```java
byte flags = (byte) 0x80;
int wide = flags;
int field = Byte.toUnsignedInt(flags);
System.out.println(Integer.toHexString(wide) + " " + Integer.bitCount(wide));
System.out.println(Integer.toHexString(field) + " " + Integer.bitCount(field));
System.out.println(Integer.bitCount(field ^ 0x81));
```

**Lines 4–6 of the full output**

```text
ffffff80 25
80 1
1
```

A Java `byte` is signed, so `0x80` reads as −128. Widen it directly to a 32-bit `int` and Java fills the extra 24 bits on the left with ones to preserve −128. `bitCount` counts those too, giving 25.

`Byte.toUnsignedInt(flags)` keeps just the eight bits from the device. Another spelling is `flags & 0xff`. The mask `0xff` has ones in its low eight positions and zeros above, so a bitwise AND clears those extra ones. To combine two bytes, do this to each one and shift the high byte left eight places to make room for the low byte.

The last line measures change. XOR of 80 and 81 leaves only the low bit. To count just the switches that turned on, intersect the changed bits with the new reading. That drops switches that turned off.

Complete example · `java-workshop-bit-count/Demo.java`

<span id="case-java-workshop-unsigned-id"></span>

## The page cursor crosses the sign bit

The API declares unsigned IDs while the client stores its cursor in an ordinary integer. I chose four values around the sign boundary. A page entirely on one side would conceal the fault.

```java
int[] ids = {0, Integer.MAX_VALUE, Integer.MIN_VALUE, -1};
java.util.Arrays.sort(ids);
for (int id : ids)
    System.out.println(Integer.toUnsignedString(id));
System.out.println(Integer.compareUnsigned(Integer.MIN_VALUE, Integer.MAX_VALUE));
```

**Lines 4–8 of the full output**

```text
2147483648
4294967295
0
2147483647
1
```

The labels are unsigned, but the ordering survives from the signed sort. The final one says that the value across the sign boundary should compare greater. Changing the printer cannot reverse decisions already made by the comparator.

I widen the IDs to positive longs before sorting and use that same domain for page filters and cursor serialization. With a page size of two, concatenate both pages and verify order as well as uniqueness.

Complete example · `java-workshop-unsigned-id/Demo.java`

<span id="case-java-workshop-base64-len"></span>

## One extra letter takes four more slots

An export column allows eight ASCII characters for an encoded thumbnail fragment. ABCDEF fits, yet three Chinese characters overflow it. Printing the byte count beside the encoding lets me see exactly which boundary I crossed.

```java
for (String s : new String[]{"A", "AB", "ABC", "ABCDEF", "一二三"}) {
    byte[] raw = s.getBytes(StandardCharsets.UTF_8);
    String b = Base64.getEncoder().encodeToString(raw);
    int pad = b.endsWith("==") ? 2 : b.endsWith("=") ? 1 : 0;
    System.out.println(raw.length + " " + b + " " + (b.length()/4*3-pad));
}
```

**Lines 4–8 of the full output**

```text
1 QQ== 1
2 QUI= 2
3 QUJD 3
6 QUJDREVG 6
9 5LiA5LqM5LiJ 9
```

Each quartet stands for at most three bytes. The final padding count tells us how many are missing. Two quartets buy six bytes. Each character in the last example needs three UTF-8 bytes, so it needs another quartet. Counting padding recovers a length only for an already valid encoding.

I test payloads of five, six and seven bytes, expecting widths of eight, eight and twelve. If the field includes a prefix, subtract its width before counting how many complete quartets fit.

Complete example · `java-workshop-base64-len/Demo.java` In that folder run `java "-Dfile.encoding=UTF-8" Demo.java`.The last line starts with 9. A 15 here is a good reason to check the source encoding before debugging Base64.

## Sources

- [Java SE 17 · HexFormat](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HexFormat.html)
- [Java SE 17 · Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html)
- [Java SE 17 · Base64](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Base64.html)

## Reflection

When I’m feeling lazy I’d love to drop the leading zeroes from a hex log. A byte of 1 followed by 23 gives me 123. Try 12 followed by 3. Also 123. There goes my evening, looking for the zeroes I saved.

## A question to consider

Both `hi` and `lo` are Java `byte` values. Try `01 FF` and `FF 01` in `((hi & 0xff) << 8) | lo`. One pair gives a negative result. Mask the low byte too, then swap the two bytes of that same pair with both masks in place. What are the three results for that pair?
