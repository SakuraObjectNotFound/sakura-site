---
title: "Auditing OCR tables when the grand total still adds up"
description: "Swap two cells in a tiny scanned order and the total still balances. Four Python fixtures show which OCR errors arithmetic can catch and where a person needs the page."
pubDate: "2026-12-15"
tags: ["Deep dives","OCR","Python","Testing"]
summaryZh: "一张两行的虚构采购单，行小计错位、数字读反，甚至单价和数量交换，都有机会骗过总计。用四组能跑的反例设计一份值得人工检查的清单。"
featured: false
draft: false
---

When choosing a document reader I want to set a tiny exam. Two products on paper add up to 49 yuan. The OCR result also says 49. Is it safe to press Import?

Swap the two line amounts. The total survives to the last cent while both rows become wrong. Then try exchanging quantity and unit price on one row and fixing the decimal formatting. The commutative law of multiplication will happily cover for the mistake. These examples persuaded me to write the acceptance checks before comparing models.

## A two-row fixture

Imagine this table on a scanned order. Quantities are whole units. Amounts have two decimal places. There is no tax, discount, shipping or merged row. I make these assumptions explicit because someone will eventually bring an order priced by weight and watch every legitimate line fail.

| Row | Product | Quantity | Unit price | Amount |
|---|---|---:|---:|---:|
| 2 | Notebook | 2 | 12.50 | 25.00 |
| 3 | Folder | 3 | 8.00 | 24.00 |

Column D holds line amounts. The printed footer says 49.00. Treat recognition as an upstream step that delivers cell locations and raw text. The program starts there and runs offline. It uploads no pictures and measures no vendor’s recognition accuracy.

## Preserve the original and compute a second value

Save this as `audit.py` and run `python3 audit.py` with Python 3.12. I keep the original strings in the input. The letter O in `8.OO` looks temptingly like a zero. Silently correcting it would hide the very evidence that a reviewer needs.

```python
import re
from decimal import Decimal

def money(raw):
    if not re.fullmatch(r"[0-9]+\.[0-9]{2}", raw):
        raise ValueError(raw)
    return int(Decimal(raw) * 100)

def audit(rows, total):
    problems = []
    observed = 0
    for cell, qty, unit, line in rows:
        if not re.fullmatch(r"[1-9][0-9]*", qty):
            raise ValueError(cell)
        observed += money(line)
        if int(qty) * money(unit) != money(line):
            problems.append(cell)
    if observed != money(total):
        problems.append("total")
    return problems

a = ("D2", "2", "12.50", "25.00")
b = ("D3", "3", "8.00", "24.00")
print(audit([a, b], "49.00"))
print(audit([a, (*b[:3], "29.00")], "54.00"))
print(audit([(*a[:3], "24.00"), (*b[:3], "25.00")], "49.00"))
print(audit([a, ("D3", "8", "3.00", "24.00")], "49.00"))
```

A strict two-decimal string becomes a decimal value and then an integer number of cents. The example assumes modest values. Production imports need length, range and currency checks to keep very long inputs out of precision trouble. Specify how to handle spaces, thousands separators, negatives and missing fields. The sample raises a format error immediately. A batch service could collect issues by cell.

## Read the four verdicts

Here is the output on Python 3.12.3.

```text
[]
['D3']
['D2', 'D3']
[]
```

The first run is the baseline. In the second, 24.00 becomes 29.00 and the footer changes from 49.00 to 54.00. Adding the observed amounts agrees perfectly with the observed footer. Multiplying quantity by unit price independently gives 24.00, flagging D3.

The third swaps both amounts. The total is still 49.00. Row checks flag two locations. D2 and D3 identify the line amounts to investigate. Either the quantity or the price could be wrong instead. Show the entire row.

The final run turns three items at eight yuan into eight items at three yuan. The row calculation and the grand total both agree. The empty list means the rules found no contradiction. If inventory depends on the quantity, the error travels on.

## Save a reviewer a trip through the document

I would show the original image on the left and jump to the page and region. On the right I would put the original string, normalised value and failed relationship together. If the engine supplies only a block location, highlight that block. A precise-looking cell outline would claim more evidence than we have.

Prioritise rows that disagree with independent information. A product catalogue might specify the pack size, or an order system might already have an expected quantity keyed by product ID. Another source stands a chance of exposing the final error. Multiplying the same extracted numbers three more times will only strengthen the arithmetic’s conviction.

For a model comparison, fix a permitted set of samples and reserve whole unseen layout families for evaluation. Track exact cell matches, orders needing no correction and human time per order. Separately count incorrect orders released automatically. Better coordinates could shorten review even if character accuracy stays flat.

For real documents, agree which fields may go to an external service, which must stay local and when images and review records expire. A few fictional strings are plenty for this test.

## Sources and further reading

[Python decimal arithmetic](https://docs.python.org/3.12/library/decimal.html) · [PaddleOCR document examples](https://www.siliconflow.cn/news/vo57ggecfisw5shjlyztz1r8)

[Where punctuation goes in screenshots](/blog/pixels-and-photo-size/) · [False alarms in a review queue](/blog/rare-events-false-alarms/)

## Reflections

That last empty list is the test I would fight to keep. It leaves a note for the next maintainer about the limits of the verdict. “No arithmetic conflict found” is a much more precise label for the button.

## A question to consider

A discount appears only in the footer. Every row passes but the final amount is five yuan lower. Which regions of the original would you open for the reviewer first?
