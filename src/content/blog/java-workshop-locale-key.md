---
title: "Lowercasing protocol keys with a fixed locale"
description: "A protocol key picks up a local accent when the locale changes. Two hosts with different regional settings must derive the same ASCII key for a header adapter."
pubDate: 2026-04-20
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "同一段协议键，换个地区设置竟然有了乡音。请求头适配器要在两台地区设置不同的机器上生成相同的 ASCII 键。"
---

Archive date 2026-04-20. First published on 2026-12-12.

Two hosts with different regional settings must derive the same ASCII key for a header adapter.

## Run the three inputs on Java 17
Save this as `Demo.java` and run `java Demo.java`. Each output line corresponds to the input in the same array position.
```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"ID","I","Index"}) {
            System.out.println(s.toLowerCase(Locale.ROOT));
        }
    }
}
```

## Check the output

```text
id
i
index
```

## Building the same index on two machines

An indexer writes a product key and a query service recreates it. I supply two locales in one process to isolate the effect of case conversion without changing the host or touching the database.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
var tr = Locale.forLanguageTag("tr");
String input = "INVOICE";
String fixed = input.toLowerCase(Locale.ROOT);
String local = input.toLowerCase(tr);
System.out.println(fixed.equals(local));
System.out.printf("U+%04X U+%04X%n", fixed.codePointAt(0), local.codePointAt(0));
System.out.println(local.toLowerCase(Locale.ROOT).equals(fixed));
```

**Additional output**

```text
false
U+0069 U+0131
false
```

In Turkish, capital I here maps to a dotless lowercase letter. The third line matters most. Running a previously lowercased key through the root locale leaves that distinction in place. Updating only the query service strands old entries.

I rebuild protocol keys from original identifiers and list collisions before switching. Names shown to readers still follow the conventions of their language. Index rules have a different audience.

## Sources and further reading

- [Java SE 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)
- [Normalising accents before indexing a search term](/blog/java-workshop-nfc/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Grouping December orders by ISO week-based year](/blog/java-workshop-iso-week/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

A fixed locale settles case mapping. Retain a display form for names that carry linguistic information.

## A question to consider

After a switch to a Turkish locale, which key should the protocol use for ID? What about the label a reader sees?
