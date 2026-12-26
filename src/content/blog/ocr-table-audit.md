---
title: "Auditing OCR tables when the grand total still adds up"
description: "Use four runnable counterexamples to show which extraction errors can survive a total check on a two-row purchase order."
pubDate: "2026-12-15"
tags: ["Deep dives","OCR","Python","Testing"]
summaryZh: "一张两行采购单有四种不同的错法。用可运行的反例检查只核对总额会漏掉什么。"
featured: false
draft: false
updatedDate: "2026-12-26"
---

When choosing a document reader I want to set a tiny exam. Two products on paper add up to 49 yuan. The OCR result also says 49. Is it safe to press Import?

Swap the two line amounts. The total survives to the last cent while both rows become wrong. Then change the second row from 3 units at 8.00 to 8 units at 3.00. Both versions pass the format checks and give 24.00. The commutative law of multiplication will happily cover for the mistake. These examples persuaded me to write the acceptance checks before comparing models.

## A two-row fixture

Imagine this table on a scanned order. Quantities are whole units. Amounts have two decimal places. There is no tax, discount, shipping or merged row. I make these assumptions explicit because someone will eventually bring an order priced by weight and watch every legitimate line fail.

| Row | Product | Quantity | Unit price | Amount |
|---|---|---:|---:|---:|
| 2 | Notebook | 2 | 12.50 | 25.00 |
| 3 | Folder | 3 | 8.00 | 24.00 |

The 2 and 3 on the left are row numbers. Product is column A, quantity B, unit price C and amount D. In the program, `D3` is the 24.00 on the folder row. The printed footer says 49.00.

Assume the OCR step has already read cell locations and text from the image. The program checks those results offline. It uploads no pictures and measures no vendor’s recognition accuracy.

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

For the final case, look up the folders by product ID in the original order. If the order counts individual folders and calls for three, the eight in the OCR result deserve a second look. If one side counts packs, find out how many folders make up a pack first.

For a model comparison, fix a permitted set of samples and reserve whole unseen layout families for evaluation. Track exact cell matches, orders needing no correction and human time per order. Separately count incorrect orders released automatically. Better coordinates could shorten review even if character accuracy stays flat.

For real documents, agree which fields may go to an external service, which must stay local and when images and review records expire. A few fictional strings are plenty for this test.

## Sources and further reading

[Python decimal arithmetic](https://docs.python.org/3.12/library/decimal.html) · [PaddleOCR document examples](https://www.siliconflow.cn/news/vo57ggecfisw5shjlyztz1r8)

[Where punctuation goes in screenshots](/blog/pixels-and-photo-size/) · [False alarms in a review queue](/blog/rare-events-false-alarms/)

## Reflections

I can see myself calling the driver back. “Where are the other five folders?” He points to the unit price. Of course. I’ve copied the eight from the price column, counted it as eight folders and sent the poor man back to search the van.

## A question to consider

Take a different order with equal quantities and different unit prices. OCR swaps the two prices. The total stays the same. Circle the cells on the original that identify which price belongs to which item. Would a crop showing just the two prices suffice?
