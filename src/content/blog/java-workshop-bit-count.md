---
title: "Counting switches in a bit mask"
description: "An entire switchboard fits in one number. Count the lights. A compatibility report needs the number of enabled switches in an integer mask."
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "一排开关挤进一个数，数数今天谁亮着。兼容性报表只要开启项数量，一个整数位图可以在解码边界完成统计。"
---

Archive date 2026-06-10. First published on 2026-12-12.

A compatibility report needs the number of enabled switches in an integer mask.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","5","15"}) {
            System.out.println(Integer.bitCount(Integer.parseInt(s)));
        }
    }
}
```

## Check the output

```text
0
2
4
```

## How one switch becomes twenty-five

A device sends a single byte, hexadecimal 80. One logger feeds the received byte directly to the counter. Another widens it as unsigned first. Both engineers insist they read the same byte. They did.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
byte flags = (byte) 0x80;
int wide = flags;
int field = Byte.toUnsignedInt(flags);
System.out.println(Integer.toHexString(wide) + " " + Integer.bitCount(wide));
System.out.println(Integer.toHexString(field) + " " + Integer.bitCount(field));
System.out.println(Integer.bitCount(field ^ 0x81));
```

**Additional output**

```text
ffffff80 25
80 1
1
```

Signed widening copies the sign bit into twenty-four new positions. The counter sees a full 32-bit integer, so it finds the original one plus twenty-four copies. Unsigned conversion keeps the count inside the eight positions the device actually sent.

The last line measures change. XOR of 80 and 81 leaves only the low bit. To count just the switches that turned on, intersect the changed bits with the new reading. That drops switches that turned off.

## Sources and further reading

- [Java SE 17 · Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html)
- [Logging byte flags as fixed-width hex](/blog/java-workshop-hex-log/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Collapsing dot segments in resource paths](/blog/java-workshop-path-normal/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Reserved bits also count. Intersect the input with the supported mask when the protocol reserves bits.

## A question to consider

Set only the high bit of a 32-bit integer. The value becomes negative. How many flags are on?
