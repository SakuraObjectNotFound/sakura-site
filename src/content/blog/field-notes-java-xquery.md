---
title: "Can Java distinguish a missing value from an empty string?"
description: "Trace a missing discount code through XQuery and Java to distinguish an empty sequence, an empty string and zero."
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["Java", "XQuery", "Saxon"]
draft: false
featured: false
summaryZh: "把一份缺失折扣码的订单交给 XQuery 和 Java，区分空序列、空字符串和数值零。"
---

A support export shows blank discount codes. Some source orders have no `code` element. Others contain an empty element. The first can mean the customer left the field alone. The second can record a deliberate removal. Export both as a blank cell and a later import has to guess.

## Keep the shape of the result

Put these four expressions into the `queries` array in the [Saxon example](/labs/java-xquery/?case=java-xquery-fn-avg). Use Java 17 and Saxon-HE 12.5. Keep the loop that prints `size()` and each item separately.

Open the source on the sample page and save the full `Demo.java`. Replace the entire array from `String[] queries = {` through `};` with the one below. Put the Saxon and XML Resolver JARs from the sample instructions in a `lib` subfolder and run `java -cp "lib/*" Demo.java` from the source directory. The array belongs inside the existing program.

```java
String[] queries = {
    "<order/>/code/string()",
    "<order><code/></order>/code/string()",
    "<order><code>0</code></order>/code/string()",
    "<order><code>A</code><code>B</code></order>/code/string()"
};
```

Neither of the first two queries prints a visible discount code. Look at `size()`. In the first order there is no `code`, so the final `string()` step never runs. The item count is zero. The second order has one `<code/>`. It supplies one empty string, so the count is one. Try printing each value inside square brackets. The first order produces no brackets at all. The second gives you `[]`.

For the third order you will see `[0]`, a string with one character. The fourth has two values, `[A]` and `[B]`.

## Define the update before converting the value

For this example, a missing element preserves the previous code. An empty string clears it. A single nonempty value replaces it. Two elements cause a validation error with the order ID. Start every test with `OLD` in the database and check what survives the update. The duplicate case should leave the previous value intact.

Wrapping the whole query in `string()` loses information early. In particular, `string(())` yields an empty string. Count first, then decide how to read each item.

## Check the evidence

[W3C · fn:count](https://www.w3.org/TR/2017/REC-xpath-functions-31-20170321/#func-count) · [W3C · fn:string](https://www.w3.org/TR/2017/REC-xpath-functions-31-20170321/#func-string)

## A single item can still have the wrong type

[Compare sum with average](/labs/java-xquery/?case=java-xquery-fn-avg&with=java-xquery-fn-sum#inspect) on the values −32768 and 32767. The sum is the `xs:integer` −1. The mean is the `xs:decimal` −0.5. A contract that carries just a string and an item count leaves the receiver to infer a type.

Add a column for the atomic type. Run `0`, `"0"` and `false()` separately and check that column before formatting. Even if a report displays all three as zero, the update path can still distinguish a number, a text field and a switch.

## Reflections

A blank cell in the export can leave the old discount code in place or wipe it out when I import the file again. Before clicking Import I’d want to know whether the original order had a `code` element at all.

## A question to consider

One order has no `code` element, one has an empty element, and a third contains the character 0. You can add one column beside the code. What would you put in it to preserve all three cases on import?
