---
title: "One storage plant on both sides of the ledger"
description: "Read a storage plant’s imports and exports separately. Check registration, the metering boundary and the conditions for a capacity payment."
pubDate: "2026-12-27"
tags: ["Power markets", "独立储能", "市场注册"]
featured: false
draft: false
summaryZh: "把独立储能站进出两笔电量分开复算，再用登记资料、计量边界和容量政策检查三种容易混淆的身份。"
---

Two identical names turn up in a list of counterparties. The morning sheet says this company bought electricity. The evening sheet says it sold electricity. The spreadsheet has a convenient button labelled “Remove duplicates”.

Move the mouse away for a moment. Finding one company on both sides of a ledger calls for a different check from finding the same transaction twice.

## Draw two arrows beside the name

Imagine a standalone grid-side energy storage plant. Assume it has registered independently and qualifies for the relevant market. This fictional statement is set in June 2026 in an area with continuous spot market operation. Read the arrows from the plant's perspective. An inward arrow means an import from the grid. An outward arrow means an export.

| Same agreed meter | Direction | Energy (MWh) | Assumed settlement price (yuan/MWh) |
| --- | --- | ---: | ---: |
| 10:00–11:00 | Import | 10 | 220 |
| 18:00–19:00 | Export | 8 | 430 |

The two intervals leave a net import of 2 MWh. If we merge the rows and keep only that two, what price belongs in the next column? Enter 220 and the evening's eight exports disappear. Enter 430 and the morning's ten imports lose their original price.

Price each arrow separately. Ten imported units cost 2,200 yuan in energy charges. Eight exported units bring in 3,440 yuan. The difference is a positive 1,240 yuan. A tempting shortcut takes the price difference of 210 and multiplies it by the eight exported units, producing 1,680. The extra 440 is exactly the purchase cost of the other two imported units.

## Where did the other two go?

Draw a box around all equipment inside the agreed meter. Record stored energy at the beginning and end. Assume no other energy crosses this boundary between the start of the morning interval and the end of the evening interval. Include all auxiliary consumption inside the box.

With equal starting and ending inventories, the two units left over from ten in and eight out account for losses and station use. Exports divided by imports give 80% at this boundary. If closing inventory is one unit higher, one of the two is still in storage. The division still yields 80%, but the conditions for interpreting it as a complete round-trip efficiency are missing.

Equipment reports often measure at a different location. Suppose a device reports 8.2 MWh discharged while the grid connection records 8 MWh exported. Check the time windows, boundaries, intervening losses and internal consumption behind the 0.2 MWh gap. The agreed metering point determines which record to use for settlement.

## What establishes independence?

Article 11 of the National Energy Administration's market registration rules covers the grid dispatch agreement, interval metering and data transfer, and relevant technical requirements for new energy storage businesses. Co-located storage is treated together with its associated participant. It may opt for independent status under the rules once requirements including independent metering and control, connection for monitoring and dispatch, and legal person status are met. A unique equipment number proves little about whether market registration has taken effect.

Keep capacity records separate too. January 2026 notice No. 114 from the NDRC and NEA allows local authorities to grant capacity tariffs to qualifying standalone grid-side facilities that support secure system operation and are outside associated storage commitments. There are eligibility lists and local transition arrangements. The two energy entries above cannot establish eligibility or a capacity payment.

Other applicable charges, equipment wear and operating costs are also missing. Entering 1,240 yuan as project profit would be as premature as pressing the delete button. Let the two rows share a participant ID. Keep their intervals, directions, meter IDs and transaction references distinct so later revisions can be matched to the originals.

This exercise uses mainland China's national documents. The registration rules took effect on publication in September 2024 for five years. The metering and settlement rules took effect in October 2025 for five years. Prices and energy data are fictional. Actual pricing and capacity arrangements require local rules in force for the project and period.

## Sources

- [NEA, Basic Rules for Electricity Market Registration, No. 76 of 2024](https://zfxxgk.nea.gov.cn/2024-09/13/c_1212399683.htm)
- [NDRC and NEA, Basic Rules for Electricity Market Metering and Settlement, No. 976 of 2025](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202508/P020250806612959537783.pdf)
- [NDRC and NEA, Notice on Generation Capacity Tariff Mechanisms, No. 114 of 2026](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20602)

## Reflections

“Remove duplicates” sounds wonderfully efficient. Then someone asks how much it cost to buy the eight units sold this evening. That is when I remember the other two units on the sheet we nearly discarded.

## A question to consider

Change morning imports to 9 MWh, keeping prices and exports fixed. Recalculate the energy cash difference. A separate report says closing inventory increased by 2 MWh. Given the closed boundary in this example, which records need checking together?
