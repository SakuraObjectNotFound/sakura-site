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

Trace the quote back through the application. Did the request specify a format? When the receiver turned the reply text into a Java object, did it keep the right type? That conversion is called deserialization. If the value already looks suspicious, step back and inspect the JSON that arrived over the wire. We’ll try a small example at each point.

<span id="case-release-lab-structured-output-per-request"></span>

## Switching native structured output between calls

Spring AI 1.1.4 added the ability to disable native structured output dynamically. When one route returns an object and another writes free text, verify which settings each request actually sends. [spring-projects/spring-ai v1.1.4 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.1.4)

### Alternate structured and free-text requests

Make three calls through the same test client: extract a name and city, write a greeting, then extract a name and city again. Capture the serialized requests at a local endpoint for your chosen provider. The first and last should carry your provider-specific structured-output setting. The middle one should follow your free-text contract. Check object decoding and plain-text presentation separately.

<span id="case-release-lab-polymorphic-tool-returns"></span>

## Testing both branches of a polymorphic tool contract

LangChain4j 1.14.0 added support for polymorphic return types and tool parameters. A pair of Java subtypes creates a concrete question for the caller: how does it tell which one arrived? [langchain4j/langchain4j 1.14.0 · 2026-04-30](https://github.com/langchain4j/langchain4j/releases/tag/1.14.0)

### Alternate the two return types

Suppose `kind` names the fulfilment method. Start by deciding which of these receipts goes to a driver and which to a shop.

- `{"kind":"delivery","street":"Pine Street"}`
- `{"kind":"pickup","shopId":"017"}`

Switch to the field names and tags your application uses. With its actual settings, check that the first receipt decodes to a delivery object with the street intact. The second should produce a pickup object with the leading zero in the shop ID. Try an unfamiliar method and see whether the application can identify the unknown tag.

<span id="case-release-lab-typed-a2a-wire-values"></span>

## What crossed the wire in a typed A2A call?

LangChain4j 1.13.1 corrected argument type handling for typed A2A agents. A printed 17 could have been a number or a two-character string. [langchain4j/langchain4j 1.13.1 · 2026-04-23](https://github.com/langchain4j/langchain4j/releases/tag/1.13.1)

### Trace a value’s type across the wire

Pass a pair of arguments between two local agents. Capture the JSON at the receiver before decoding. We’ve agreed on an integer quantity and a string reference. Expect something like this.

`{"quantity":17,"reference":"017"}`

Change the quantity to 0 and send again. Check both its value and whether it came in quotes. Check the leading zero on the reference too. Formatting both fields as strings before logging makes it hard to tell which end lost the quotes.

## Reflection

Rub the quotes off `"0"` and the report looks tidy. We might even save the person preparing the quote some work. But when they ask who signed off on “no discount,” I can hardly point to the eraser.

## A question to consider

An old record has just two columns. “Field present” is ticked and the discount reads 0. The original JSON is gone. Write two JSON objects from the table that could have left this record. Can support promise the customer that no discount applies?
