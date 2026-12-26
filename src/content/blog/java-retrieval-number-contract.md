---
title: "Two adjacent catalogue numbers that tie in a Java search filter"
description: "Run one Java fixture for two search integrations. It covers integer precision, decimal scale and catalogue IDs with leading zeroes."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","Spring AI","LangChain4j","RAG"]
featured: false
draft: false
summaryZh: "把 Spring AI 与 LangChain4j 的数值过滤更新合在一组测试里，检查浮点舍入、十进制相等和编号字符串的含义。"
---

A catalogue sync stores the last sequence number it read. The next query asks for greater values. One day the very next record disappears. Its number looks different in the log, yet the comparison says the two values tie.

Two maintenance notes suggest a useful test. [Spring AI 2.0.4](https://github.com/spring-projects/spring-ai/releases/tag/v2.0.4) corrected numeric comparisons in S3 filters. [LangChain4j 1.19.8](https://github.com/langchain4j/langchain4j/releases/tag/1.19.8) mentions numeric comparison in Azure AI Search. This independent Java 17 fixture gives both adapters the same inputs to check.

## Start with consecutive integers

Run `java FilterNumbers.java`. The first pair straddles a precision boundary at two to the power of 53. At this magnitude, adjacent representable `double` values are two units apart.

```java
import java.math.BigDecimal;

public class FilterNumbers {
    static boolean above(String value, String limit) {
        return new BigDecimal(value).compareTo(new BigDecimal(limit)) > 0;
    }

    public static void main(String[] args) {
        String x = "9007199254740993", y = "9007199254740992";
        System.out.println(Double.parseDouble(x) > Double.parseDouble(y));
        System.out.println(above(x, y));
        var a = new BigDecimal("3.0");
        var b = new BigDecimal("3.00");
        System.out.println(a.equals(b));
        System.out.println(a.compareTo(b) == 0);
        System.out.println("007".equals("7"));
    }
}
```

The first line converts both strings to `double`. Both now represent 9007199254740992, so the greater-than test prints `false`. On the next line, `above` builds each `BigDecimal` directly from the original string. The final digits 3 and 2 survive and the test prints `true`.

When debugging the sync, pause just after JSON decoding. If both values are already identical there, no later comparison can tell which one used to end in 3.

Lines three and four also read `false` and `true`. The [BigDecimal contract](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html) includes scale in `equals` and compares numeric values in `compareTo`. The final result is `false`. Our shelf identifier uses a string because the leading zeroes carry meaning.

## Take the fixture to a real index

In an isolated collection, insert two records with identical text and consecutive sequence numbers. Choose a field type that can hold both values exactly. Fetch the records individually to verify the final digits survived storage. Apply a strict lower bound equal to the smaller number. Only the larger record should qualify.

A store limited to floating-point metadata needs a different field design. One option keeps sequence numbers in a database with long integer support and stores stable document IDs in the vector index. Test the effect of filter placement on the number of retrieved records separately.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `FilterNumbers.java`

## Reflection

Serial number, size, shelf code. Three columns that look equally numeric. Drop a leading zero from a shelf code and I’ll notice when I go looking for the box. Alter the last digit of a serial number and the next page might skip an item and still look perfectly full.

## A question to consider

Pass `9007199254740993` and `9007199254740992` through `double` before creating the two `BigDecimal` values. Can the larger ID still pass a strict greater-than filter on its own? Run the test again, this time constructing each `BigDecimal` directly from the original string.
