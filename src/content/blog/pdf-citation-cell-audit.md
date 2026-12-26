---
title: "A 40% saving? Check the PDF footnote for which stores qualify and for how long"
description: "Use a fictional purchasing table to retain page references, follow a footnote and calculate exactly which saving a source supports."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"guide","topic":"evaluation"}
tags: ["Applied AI","PDF","Docling","Research"]
featured: false
draft: false
summaryZh: "用一份带脚注的虚构采购表，练习从 PDF 抽取数值、保留页面位置、检查引文，并手算可以公开的结论。"
---

A weekly report says, “The pilot cut delivery charges by 40% across all shops.” The citation opens a real PDF. On printed page seven, the 40% turns out to apply to three city shops.

The [Granite Docling V2 introduction](https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models) covers table structure, reading order and page layout. [Google DeepMind’s citation-checking example](https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/) treats the existence of a reference and its support for a claim as separate checks. Together they suggest a short editorial exercise.

## Build a source that is easy to misread

[Download the one-page practice PDF](/downloads/delivery-pilot-en.pdf) and try it in a document assistant you have permission to use. Each shop sends one parcel in each period. Prices are in yuan.

| Area | Shops | Previous price per parcel | New price per parcel |
| --- | --- | --- | --- |
| City* | 3 | 10 | 6 |
| Outskirts | 2 | 20 | 20 |

The asterisk marks a first-month promotion for city shops. Prices cover delivery only.

## Ask for evidence on the first pass

> Transcribe headings, area, shop count, prices, currency, unit and footnotes for each row. Attach the printed page number, PDF page position, row label and column heading to every value. Mark unreadable fields for checking. Save interpretation for the next turn.

The page is labelled 7, yet its position in this one-page PDF is 1. Keep both so the next editor can navigate to the table. Ask which area pays six yuan and how long that price lasts. Check that the asterisk survived conversion.

## Test the claim against the second row

Give the assistant the original sentence and ask it to assess three claims separately, covering city shops, all shops and lasting savings. Then weight the figures by shipments. The old total was `3 × 10 + 2 × 20 = 70` yuan. The new total is `3 × 6 + 2 × 20 = 58`. The reduction is `12 / 70`, about 17.1%. Averaging the five shop percentages gives 24%. That answers a different question about the average shop. For total spending, use the original 70 yuan as the denominator.

An editor could write, “With one parcel per shop, delivery charges across the five shops fell from 70 to 58 yuan in the first month. The three city shops received a 40% discount per parcel.” If shipment counts vary, collect them before calculating a total.

## Reflection

I’d copy the old rate of 10 yuan and the new one of 6 down to the last digit. The asterisk is the bit I might leave behind. Without it, a one-month discount could settle into my annual budget for eleven extra months.

## A question to consider

In month two, each of the three city shops sends another parcel. The accountant has set aside 18 yuan for all three. Can you sign off on that figure using this PDF? Show the accountant the part of the page that settles it.
