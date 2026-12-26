---
title: "Keeping type information across three AI interfaces"
description: "Check absence, nulls and number types from schema selection to tool return and agent transport."
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "spring-ai", "langchain4j"]
draft: false
summaryZh: "从请求约束、多态返回值到代理之间的传输，验证缺失、空值和数字类型。"
---
A support agent asks whether a quote includes a discount. The screen shows zero for all three quotes. Keep a copy of what the tool returned in the test before changing the display code.

| Incoming JSON | Contract for this exercise | Display |
| --- | --- | --- |
| `{}` | The quote is still pending | Awaiting quote |
| `{"discount":0}` | Numeric zero means no discount | No discount |
| `{"discount":"0"}` | Only numbers are accepted, so a string is invalid | Check discount format |

The third row is a choice for this exercise. If a legacy contract allows strings, record the original type before applying the agreed conversion.

Trace the second row. The schema declares a number, the tool sends an unquoted zero and the receiver reads numeric zero. That row is ready for display. Now try the first row. If the receiver has already filled in zero for the missing field, the screen has lost the clue it needs to show “Awaiting quote”.

The three exercises stop at different points. Check whether a request setting leaks into the next call, whether the receiver can distinguish two kinds of result, and what the JSON looks like just before decoding.

<span id="case-release-lab-structured-output-per-request"></span>

## Switching native structured output between calls

Spring AI 1.1.4 added the ability to disable native structured output dynamically. When one route returns an object and another writes free text, verify which settings each request actually sends. [spring-projects/spring-ai v1.1.4 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.1.4)

### Alternate structured and free-text requests

Make three calls through the same test client: extract a name and city, write a greeting, then extract a name and city again. Capture the serialized requests at a local endpoint for your chosen provider. The first and last should carry your provider-specific structured-output setting. The middle one should follow your free-text contract. Check object decoding and plain-text presentation separately.

<span id="case-release-lab-polymorphic-tool-returns"></span>

## Testing both branches of a polymorphic tool contract

LangChain4j 1.14.0 added support for polymorphic return types and tool parameters. A pair of Java subtypes creates a concrete question for the caller: how does it tell which one arrived? [langchain4j/langchain4j 1.14.0 · 2026-04-30](https://github.com/langchain4j/langchain4j/releases/tag/1.14.0)

### Alternate the two return types

In your application’s serialization contract, choose distinct kind tags for delivery and collection. Give delivery a street and collection a shop identifier. Decode both fixtures with production settings and check each concrete subtype and its unique field. Then try an unknown tag and verify that the application produces a recognizable failure. Use the tags your application actually declares.

<span id="case-release-lab-typed-a2a-wire-values"></span>

## What crossed the wire in a typed A2A call?

LangChain4j 1.13.1 corrected argument type handling for typed A2A agents. A printed 17 could have been a number or a two-character string. [langchain4j/langchain4j 1.13.1 · 2026-04-23](https://github.com/langchain4j/langchain4j/releases/tag/1.13.1)

### Trace a value’s type across the wire

Capture JSON at a local test receiver before deserialization. Give it an integer quantity and a string reference. Send quantity 17 with reference “017”, then change the quantity to zero. Inspect JSON node types, the leading zero and the numeric value. Formatting both values as log strings too early destroys the evidence.

## Reflection

Rub the quotes off `"0"` and the report looks tidy. We might even save the person preparing the quote some work. But when they ask who signed off on “no discount,” I can hardly point to the eraser.

## A question to consider

The receiver now records whether the field was present. Rows two and three both have a tick in that column and both display 0. Under the rules in the table, only one should pass. What else needs recording while the original JSON is still available?
