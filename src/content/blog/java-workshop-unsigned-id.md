---
title: "Reading unsigned 32-bit IDs from a wire format"
description: "The ID grew up and Java gave it a minus sign. The wire format uses the high bit for an identifier. A Java int retains those bits and needs unsigned formatting on output."
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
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

## Sources and further reading
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Looking up the configuration effective at a timestamp](/blog/java-workshop-tree-floor/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Check the database column range before writing the decoded identifier.

## A question to consider

Pass 4294967295 to an interface reading signed 32-bit integers. How would it interpret the same bits?
