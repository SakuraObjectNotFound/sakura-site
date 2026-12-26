---
title: "Which addition turned the byte counter negative?"
description: "Add two valid file lengths beyond the range of int and compare three counting strategies in Java 17."
pubDate: "2026-12-12"
updatedDate: "2026-12-18"
tags: ["Java", "Java 17", "Testing"]
draft: false
featured: false
summaryZh: "两个合法文件长度相加后超出 int 上限。在 Java 17 中对比三种计数方式，定位溢出的那一步。"
---

The last chunk reports 600,000,000 bytes. The upload service has already received 1,800,000,000. Each value looks reasonable in a log. Together they produce a negative total. We can reproduce that failure with two numbers and leave the file system out of the test.

## When does the expression become a long?

Save the following as `ByteCount.java` and run `java ByteCount.java` with JDK 17. Predict which operation will throw before reading the output.

```java
class ByteCount {
    public static void main(String[] args) {
        int received = 1_800_000_000, chunk = 600_000_000;
        long late = received + chunk;
        System.out.println(late);
        System.out.println((long) received + chunk);
        try {
            System.out.println(Math.addExact(received, chunk));
        } catch (ArithmeticException e) {
            System.out.println("overflow");
        }
    }
}
```

```text
-1894967296
2400000000
overflow
```

The sum, 2,400,000,000, exceeds the largest `int`, 2,147,483,647. Both operands on the right of the first assignment are `int` values. Only the low 32 bits of the sum survive. Read as a signed integer, the result is `2,400,000,000 − 4,294,967,296 = −1,894,967,296`. The variable `long late` faithfully stores that negative result.

The second expression puts `(long)` before `received`, so the addition itself uses `long`. The third requires a result that fits into an `int`. When `Math.addExact` throws, the program prints `overflow`.

## Decide what the interface promises

If the protocol permits files over 2 GiB, follow the counter through the response field and database column. A cast back to int during serialisation can bring back the negative number. If the wire format imposes an int limit, validate the new total before accepting the chunk. Keep the previous count intact on failure and explain the limit in the response.

For a boundary test, start two independent runs at `Integer.MAX_VALUE - 1`. Add 1 in the first run and 2 in the second. The first should reach the maximum. The second should trigger the limit.

## Check the evidence

[Compare three small Commons Math inputs](/labs/java-api/?case=java-api-arithmeticutils-addandcheck) · [Java 17 · Math.addExact](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html#addExact(int,int))

## What should survive a failed addition?

Start with the [three small addAndCheck calls](/labs/java-api/?case=java-api-arithmeticutils-addandcheck). Replace the last one with `ArithmeticUtils.addAndCheck(Long.MAX_VALUE, 1L)`. The argument throws before `show` receives a value. A test that stops at the exception says little about whether an upload can resume.

Start the counter at 10. Try to add `Long.MAX_VALUE`. Catch the exception and read the counter again. It should still say 10. Accept a five-byte chunk and check for 15. The final two reads distinguish an implementation that computes before committing from one that changes state before it notices the overflow.

## Reflections

In `long total = a + b`, that reassuring word on the left nearly had me. Cover the assignment and work out the addition on its own. Suddenly the negative number has a perfectly good explanation.

## A question to consider

You widen the counter and the same upload callback arrives twice. What small test would distinguish bad arithmetic from double counting?
