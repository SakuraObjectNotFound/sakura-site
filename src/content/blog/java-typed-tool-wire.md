---
title: "Keeping type information across three AI interfaces"
description: "Check absence, nulls and number types from schema selection to tool return and agent transport."
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "spring-ai", "langchain4j"]
draft: false
summaryZh: "从请求约束、多态返回值到代理之间的传输，验证缺失、空值和数字类型。"
---

Prepare three quotes. Omit the discount in one, use numeric zero in another and the string “0” in the third. Save the request schema, tool return and decoded object. The first quote is pending and the second explicitly has no discount. The contract decides the third. As soon as any two become indistinguishable, check whether the contract permits that conversion. The A2A example in section three uses a quantity and a reference number to show how to capture a JSON sample before decoding.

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

The sales rep hasn’t entered a discount yet, but somewhere a helpful bit of software has pencilled in zero. I’d send three quotes through side by side, one with the field missing, one with numeric 0 and one with the string “0”. As soon as two look alike, I’d check what changed at that step.

## A question to consider

When an older client can’t read the new format, what should it preserve so a colleague can tell “no discount” from “no quote yet”?
