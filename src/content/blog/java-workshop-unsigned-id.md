---
title: "Reading unsigned 32-bit IDs from a wire format"
description: "The wire format uses the high bit for an identifier. A Java int retains those bits and needs unsigned formatting on output."
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "协议把最高位也用于编号，Java int 容器保留位模式，显示时需要无符号解释。"
---

Set the high bit of a 32-bit ID and a signed Java int reads it as negative. A signed sort can put the newest ID at the front.

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2147483648","4294967295","0"}) {
            System.out.println(Integer.toUnsignedLong(Integer.parseUnsignedInt(s)));
        }
    }
}
```

**Output**

```text
2147483648
4294967295
0
```

## The page cursor crosses the sign bit

The API declares unsigned IDs while the client stores its cursor in an ordinary integer. I chose four values around the sign boundary. A page entirely on one side would conceal the fault.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
int[] ids = {0, Integer.MAX_VALUE, Integer.MIN_VALUE, -1};
java.util.Arrays.sort(ids);
for (int id : ids)
    System.out.println(Integer.toUnsignedString(id));
System.out.println(Integer.compareUnsigned(Integer.MIN_VALUE, Integer.MAX_VALUE));
```

**Additional output**

```text
2147483648
4294967295
0
2147483647
1
```

The labels are unsigned, but the ordering survives from the signed sort. The final one says that the value across the sign boundary should compare greater. Changing the printer cannot reverse decisions already made by the comparator.

I widen the IDs to positive longs before sorting and use that same domain for page filters and cursor serialization. With a page size of two, concatenate both pages and verify order as well as uniqueness.

## Sources and further reading

- [Java SE 17 · Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html)
- [Decoding an insertion point from binary search](/blog/java-workshop-binary-search/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Looking up the configuration effective at a timestamp](/blog/java-workshop-tree-floor/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Check the database column range before writing the decoded identifier.

## A question to consider

Pass 4294967295 to an interface reading signed 32-bit integers. How would it interpret the same bits?
