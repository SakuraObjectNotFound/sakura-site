---
title: "Which record patterns survive the JDK 28 preview change?"
description: "A file offset just above Integer.MAX_VALUE makes a useful migration test. Deconstruct a record on JDK 21 and give oversized offsets a separate path."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","JDK 21","JDK 28"]
featured: false
draft: false
summaryZh: "用跨过 Integer.MAX_VALUE 的文件偏移量做一次迁移练习。在 JDK 21 解构 record，再决定越界数据走哪条路径。"
---

A file index stores offsets as `long` values. An older reader accepts an `int` starting position. Cast 2,147,483,648 directly and you get −2,147,483,648. The log suggests a request to read before the start of the file. The error occurred before the reader was even called.

## Compare the pattern with the record declaration

[Inside Java’s 8 December migration note](https://inside.java/2026/12/08/quality-heads-up/) says JDK 28 early-access builds discontinued the primitive pattern preview starting at build 27. During a source review, put the types in the pattern alongside the record declaration.

The `Slice` record below holds a starting offset and a length. The declaration says `long offset`. The `instanceof` line also says `long offset` as it extracts that value. This record pattern was finalised in JDK 21 and can stay.

If a narrower pattern used to check whether the offset fit into an `int` during extraction, move the check one step later. Read the full `long` first, then decide whether to call the old reader.

## Route four inputs

Save the file as `OffsetRoute.java` and run `java OffsetRoute.java` on JDK 21. The example checks the starting offset only. The file reader must still check the endpoint and available bytes against the file length.

```java
public class OffsetRoute {
    record Slice(long offset, int length) {}

    static String route(Object value) {
        if (!(value instanceof Slice(long offset, int length))) return "SKIP";
        if (offset < 0 || length <= 0) return "INVALID";
        if (offset > Integer.MAX_VALUE) return "WIDE";
        return "LOCAL " + Math.toIntExact(offset);
    }

    public static void main(String[] args) {
        System.out.println(route(new Slice(-1, 1)));
        System.out.println(route(new Slice(Integer.MAX_VALUE, 1)));
        System.out.println(route(new Slice(1L + Integer.MAX_VALUE, 1)));
        System.out.println(route(null));
    }
}
```

The lines are `INVALID`, `LOCAL 2147483647`, `WIDE` and `SKIP`. The `L` in the third input matters. Change `1L` to `1` and the addition happens with two `int` operands. It overflows before conversion to `long`, sending your test down the negative-offset path.

Route `WIDE` to a reader that supports long offsets. Even a service that rejects large files should count oversized and negative offsets separately. Combining the two can make a perfectly valid large file look like a corrupt index.

## Clean the producing modules too

When switching early-access builds within the same feature release, previously compiled classes may still run. Recompile the modules that produce those classes in a clean directory, then rebuild their consumers. Record the full compiler and runtime versions in the build log. The exercise here checks a replacement that runs on JDK 21.

## Reflection

Even setting up “maximum plus one” takes care. Do the addition in the narrower type and the negative number arrives before the test has even started. I’d print the incoming offset and check for 2,147,483,648 before looking at the routing logic.

## A question to consider

The legacy reader needs the position of the last byte to fit in an `int` too. A two-byte read starts exactly at the maximum. Which reader should get it?
