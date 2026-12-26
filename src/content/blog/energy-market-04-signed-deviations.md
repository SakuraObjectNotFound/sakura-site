---
title: "One interval over, one under. What goes in the total?"
description: "Restore the signs on a buyer’s worksheet and distinguish net imbalance, absolute error and the real-time energy adjustment."
pubDate: "2026-12-27"
tags: ["Power markets", "实时市场", "偏差电量"]
featured: false
draft: false
summaryZh: "给一张用户侧模拟清单补上正负号，算清净偏差、绝对偏差与实时电能量费用各自回答的问题。"
---

Some spreadsheets make you want to delete the last row on sight. Interval, day-ahead energy, metered use, deviation. Everything adds up. At the bottom sits a bold zero next to a charge of 500 yuan. Side by side, they almost invite a story about a penalty.

Leave the row alone for a moment. Widen the sheet and see which column the printer pushed onto page two.

## Whose plus sign is it?

Take the wholesale buyer's side in a June 2026 exercise. We have two consecutive fifteen-minute intervals in a market with both day-ahead and real-time trading. Both records cover the same customers and metering boundary. The clock is on Beijing time. Metered energy has been checked. Use one real-time settlement price per interval and set longer-term contracts and other charges aside.

| Interval | Day-ahead cleared (MWh) | Actual use (MWh) | Real-time price (yuan/MWh) |
| --- | ---: | ---: | ---: |
| 14:00–14:15 | 5 | 6 | 650 |
| 14:15–14:30 | 5 | 4 | 150 |

An internal forecast yesterday put the first interval at 5.5 MWh. If we were assessing that forecast, actual use of 6 would put the underestimate at half a megawatt-hour. Here the comparison is with the day-ahead clearing result. Subtract 5 to get +1 in the first interval. Actual use falls short in the second, giving −1.

Write the convention into the heading. Subtract day-ahead from actual and count a payment by the buyer as positive. Check the convention afresh for a seller's record or a ledger that treats receivables as positive. The word “deviation” alone can give two readers quite different convictions.

## Find the right heading for zero

Adding +1 and −1 does give zero net deviation. This answers whether total use across the half hour exceeded the total cleared a day ahead.

To measure how far off the two intervals were, put the minus sign aside temporarily. The distances add to 2 MWh. Divide by two for the mean absolute deviation per interval. The magnitude survives but the direction is gone. Two excesses of one each or two shortfalls of one each would give the same mean.

Put the sign back for the money. The extra unit in the first interval adds 650 yuan to expenditure. The missing unit in the second saves 150. The buyer's real-time energy adjustment comes to +500 yuan. We used consumption, cleared quantities and prices. We introduced no separate assessment charge. A claim that this is a penalty would require an applicable provision and a calculation.

## Which column did the printer lose?

Swap the entries in the final column. Both readings and both day-ahead results stand. Now the first interval adds 150 yuan and the second saves 650. The net is −500 yuan. A simple reversal of prices has moved the account by a thousand yuan.

A subtler mistake puts the half-hour average price of 400 on both rows. The amounts cancel perfectly. The two zeros at the foot of the page look reassuring. Here the opposite deviations are exactly one MWh each, so the net charge must equal the price spread times one MWh. That short check catches the shortcut.

There is another scale to check. Using 5 MWh in fifteen minutes means average power of 20 MW. Multiply an average power reading by a quarter of an hour to obtain energy. If a row carries only one timestamp, find out which end of the interval it labels. Pair energy ending at 14:15 with a price starting at 14:15 and you are a whole interval out.

Try using two sticky notes as time labels. Write 14:00–14:15 on one beside the first reading and on another beside its price. Sort each column by its own file's row numbers. If the notes separate, the row numbers cannot pair the records. Match by coverage, interval boundaries and version instead.

The calculation isolates one component of Article 92 for markets running day-ahead trading in mainland China's national trial spot rules. Article 129 of that NDRC and NEA text specified 15 October 2023 to 15 October 2026. The national metering and settlement rules took effect in October 2025 for five years. Durations and prices here are fictional. Actual statements require the local rules for the trading period and the applicable settlement records.

## Sources

- [NDRC and NEA, Basic Rules for the Electricity Spot Market (Trial), No. 1217 of 2023, historical text](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202309/P020230915357678894853.pdf)
- [NDRC and NEA, Basic Rules for Electricity Market Metering and Settlement, No. 976 of 2025](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202508/P020250806612959537783.pdf)

## Reflections

Whoever keeps the minus signs saves the next reader quite a conversation. I am wary of summaries where everything has already been “taken care of”. To explain the 500 yuan, I still need the printer to cough up that last column.

## A question to consider

Keep the original prices. A check revises the second reading from 4 to 4.5 MWh. Recalculate net deviation, the sum of the absolute deviations and the real-time energy adjustment. If the old charge can only be amended by adding one correction line, what amount and sign belong there?
