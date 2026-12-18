---
title: "Keep a source location for every important number in a scanned table"
description: "All three digits survived the scan. Pity they landed one column over. Trace each number back to its page, row and column."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "work"}
tags: ["AI Guide", "Workflows"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "三位数都抄对了，抄到隔壁列也白搭。练习把扫描表上的数字送回它原来的页、行和列。"
---

## Tracing a cell back to page five

Use the fixture “page 5; item A, quantity 5, unit price 15; item B, quantity 2, unit price 9”. The page does not print a total. Prepare three fields: source value, location and derived value. Some OCR services return boxes. With text input, row and column labels provide a location.

## Try it

> Create a table of items. Give page, row and column for each quantity and price. Calculate each line value separately and label it as derived. Distinguish the two fives in the fixture and identify the one used for quantity.

## Check the result

A should total 75, B should total 18 and the sum should be 93. Change the page number to 6 and repeat. All amounts should remain the same. A changed total exposes a page decoration being used as business data.

## Sources

- [Mistral AI · OCR 4 · 2026-06-23](https://mistral.ai/news/ocr-4/)
- [More guides on this topic](/ai/guides/#work)

## Reflections

Changing the page number costs almost nothing. It checks whether the extraction follows table structure or merely collects nearby digits.

## A question to consider

Which unrelated number would you change to test whether an extractor reads the right column?
