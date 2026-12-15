---
title: "Reading unsigned 32-bit IDs from a wire format"
description: "The ID grew up and Java gave it a minus sign. The wire format uses the high bit for an identifier. A Java int retains those bits and needs unsigned formatting on output."
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "编号长得太大，Java 读出来怎么还带了负号？协议把最高位也用于编号，Java int 容器保留位模式，显示时需要无符号解释。"
---

Archive date 2026-01-22. First published on 2026-12-12.

The wire format uses the high bit for an identifier. A Java int retains those bits and needs unsigned formatting on output.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"2147483648","4294967295","0"}) {
            System.out.println(Integer.toUnsignedLong(Integer.parseUnsignedInt(s)));
        }
    }
}
```

## Check the output

```text
2147483648
4294967295
0
```

## The page cursor crosses the sign bit

The API declares unsigned IDs while the client stores its cursor in an ordinary integer. I chose four values around the sign boundary. A page entirely on one side would conceal the fault.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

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
