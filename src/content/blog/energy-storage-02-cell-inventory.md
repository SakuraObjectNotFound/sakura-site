---
title: "How many cells are in that cabinet?"
description: "Recover a missing level in a cabinet inventory and check the nominal energy two ways."
pubDate: "2026-12-27"
tags: ["Energy storage", "电芯", "Battery"]
featured: false
draft: false
summaryZh: "从一张少写了层级的清单开始，用串并联和两条独立的算式核对模拟储能柜。"
---

A mock inventory lists two cabinets, eight modules and sixteen cells. Whoever checks the delivery will probably circle “eight.” Eight altogether? Eight in a cabinet? Eight on each rack?

One small word could help more than a photograph of the whole cabinet. That word is “each.”

## Follow the identifiers down

Give the equipment an address book. The site has cabinets A and B. Each contains two battery strings, each string eight modules, each module sixteen cells. The cabinets also house monitoring and temperature control equipment. Keep those entries to one side for this count.

A cell is the smallest individually numbered energy storage unit in our directory. Cells form modules. Some documents describe a boxed assembly at this level as a pack. Several modules form an electrically connected group managed together, here called a string. The cabinet is an enclosure. The number of strings it houses depends on the product. Assuming one string per cabinet is like allowing one household per apartment building.

Write down “B, string 2, module 8, cell 16.” It takes all four parts to identify the cell. Cover the first two and a search for cell 16 in module 8 returns four matches. A chart labeled only “cell 16” has 32 possible namesakes. Before comparing two surprisingly different temperatures, check the full addresses.

Count back up. Eight times sixteen makes 128 cells per string. Two strings give 256 per cabinet. Across the site there are four strings, 32 modules and 512 cells. Adding module subtotals to the individual cell rows would conjure up another 512 cells.

## Count again in units of energy

The directory gives quantities. Voltage and charge capacity require information about the grouping. We will read a fictional specification and calculate nominal values only. Real products have their own electrical arrangements.

Assume a nominal cell voltage of 3.2 volts (V) and a rated capacity of 100 ampere-hours (Ah). Ampere-hours measure charge. Multiply by nominal voltage to estimate nominal energy. One cell gives 3.2 × 100 = 320 watt-hours (Wh). There are 1,000 Wh in a kWh, so the table shows 320 ÷ 1,000 = 0.32 kWh per cell. The 512 cells give 163,840 watt-hours, or 163.84 kWh.

Take a second route. The sixteen cells in a module are in series. The same current passes through each, so voltages add while ideal charge capacity stays at 100 Ah. The eight modules are also in series.

| Scope | Nominal voltage | Rated capacity | Nominal energy |
| --- | --- | --- | --- |
| Cell | 3.2 V | 100 Ah | 0.32 kWh |
| Module | 51.2 V | 100 Ah | 5.12 kWh |
| String | 409.6 V | 100 Ah | 40.96 kWh |
| Two parallel strings in a cabinet | 409.6 V | 200 Ah | 81.92 kWh |

The rule changes in the last row. Identical parallel branches share current at the same terminal voltage. Here the ampere-hours add. Summing energy across both cabinets brings us back to 163.84 kWh. If a sheet lists 12,800 Ah per string, check whether somebody added the ampere-hours of every cell in series.

There is a further check. Energy in successive rows increases by factors of sixteen, eight and two. The directory supplies the same numbers for cells per module, modules per string and strings per cabinet. A stray factor of ten is a good reason to inspect units and decimal points.

## What is missing even when both totals agree?

Agreement establishes consistency among counts, voltages and ampere-hours on paper. Neither calculation includes remaining charge, strings under maintenance or the changing voltage during discharge. Actual delivery requires operating records. A meter need not advance by the nominal energy figure today.

Practice on public documents. A project filing in Qingxin District, Qingyuan describes sixteen cells in a module and 25 modules in a string. A separate Yuxi filing lists pack configuration and string count in its enclosure specifications. Supply the missing “each” separately for each drawing. Borrowing a module count from one to complete the other can produce a very convincing wrong total.

## Sources

- [Qingxin District project filing, battery modules and strings](https://www.qingxin.gov.cn/attachment/0/186/186313/1618389.pdf#page=18)
- [Yuxi project filing, enclosure specifications in Table 2-5](https://m.yuxi.gov.cn/u/cms/yxszfxxgk/202504/03112712jzly.pdf#page=27)

## Reflections

After counting more than five hundred cells it feels good to reach the last one. Fold over the left edge of the list and four perfectly distinct cells suddenly have the same name. The column I was most tempted to cut for space deserves to stay.

## A question to consider

A single cabinet export contains exactly 256 rows. Would the count reveal that the first string was exported twice? Which fields would you group by, and how many distinct child identifiers should appear in each group?
