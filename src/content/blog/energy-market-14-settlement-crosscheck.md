---
title: "A 160 yuan settlement gap. Check the price points first"
description: "Reconcile a buyer’s energy statement two ways and trace a 160 yuan discrepancy to a settlement reference price."
pubDate: "2026-12-27"
tags: ["Power markets", "结算复核", "现货市场"]
featured: false
draft: false
summaryZh: "一份买方底稿有两处价格。沿着差价和差量两条计算路径，把不见的 160 元定位到一个结算参考点。"
---

Here is a note awaiting a signature.

“Metered energy for the interval was 11 MWh. Our calculation gives 3,960 yuan. The statement for review shows 4,120. Difference 160 yuan. Please check the meter.”

Sign in pencil. We may want to erase that last sentence.

## Put four prices side by side

Imagine reviewing a wholesale buyer's settlement record for August 2026. Isolate one interval, one consumption unit and one medium- or long-term contract. The market runs day-ahead and real-time trading. Energy is in MWh and prices in yuan per MWh. Positive amounts are buyer expenses.

| Record | Energy | Price |
| --- | ---: | ---: |
| Contract allocation for this interval | 8 | 320 |
| Day-ahead clearing at the buyer's settlement location | 10 | 400 |
| Verified consumption and real-time price at that location | 11 | 600 |
| Spot price at the contractual settlement reference point |  | 380 |

The last blank is deliberate. The reference point supplies a comparison price for the contract calculation. There is no fourth purchase. Assume it uses a day-ahead price from another location. Different locations can have different prices. Equal prices at the two points would hide today's mistake.

Reconstruct the 3,960 yuan worksheet. Eight contracted units at 320 cost 2,560 yuan. Two more cleared a day ahead at 400 cost 800. One extra unit of actual consumption adds 600. The three amounts do sum to 3,960. Only three of the four prices were used.

## Start with all ten units at the day-ahead price

Take a clean sheet. Under the assumed price-difference method, first value all ten day-ahead units at 400, for 4,000 yuan. Add 600 for the one extra real-time unit. The subtotal is 4,600.

Now apply the longer-term contract. Each of eight units has a contract price of 320 and a reference price of 380. Contract minus reference gives −60. Eight times −60 reduces the charge by 480 yuan. The result is 4,120, matching the statement.

Check by grouping quantities instead. Split the ten day-ahead units into eight covered by contract and two remaining. The eight have already been valued at the buyer's day-ahead price of 400, then reduced by sixty each, leaving 340 per unit. Equivalently, take the contract price of 320, add the buyer's day-ahead price of 400 and subtract the reference price of 380. The eight cost 2,720 yuan. Two more remain at 400 each and one real-time unit at 600. Again the total is 4,120.

Put the calculations side by side. Circle the term that stays the same in both.

- Price differences give 10 × 400 + (11 − 10) × 600 + 8 × (320 − 380) = 4,120 yuan.
- Volume differences give 8 × (320 + 400 − 380) + (10 − 8) × 400 + (11 − 10) × 600 = 4,120 yuan.

The first worksheet missed twenty yuan on each of eight units, exactly 160. Under our assumptions these methods regroup the same inputs. Use one to check the other. Adding their results together would charge twice for the same business.

## Leave a useful review note

Change only the reference price from 380 to 400. The contract adjustment becomes a credit of eighty per unit and the total returns to 3,960 yuan. An incorrect reference price alone could explain the discrepancy. Check the applicable contract terms, reference point ID, price publication time and data version used in settlement. If the right price really is 380, erase the request for a meter check.

Retain a worksheet with the interval, consumption unit, contract ID and version. Show the calculation, review amount and difference. If a price was wrong, keep both original and corrected lines. Raise any unresolved difference through the applicable local channel within its deadline. This reconciles only the energy subtotal. Ancillary services, allocations and rebates need separate checks.

Article 38 of the NDRC and NEA metering and settlement rules provides a one-working-day window for verification, objections and confirmation of the review statement. Missing it means deemed confirmation. Qualifying regions may further optimize procedures and timing. The national rules took effect in October 2025 for five years. Keep the review version, formal settlement statement and subsequent grid company bill distinct.

This exercise uses the two formulations for markets with day-ahead trading in Article 92 of mainland China's national trial spot rules. That text specified 15 October 2023 to 15 October 2026. Articles 73 and 74 of the medium- and long-term rules, effective March 2026 for five years, cover reference points and settlement methods. The applicable rules determine the method in practice.

## Sources

- [NDRC and NEA, Basic Rules for the Electricity Spot Market (Trial), No. 1217 of 2023, historical text](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202309/P020230915357678894853.pdf)
- [NDRC and NEA, Basic Rules for the Medium- and Long-Term Electricity Market, No. 1656 of 2025](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202512/P020251226622166557290.pdf)
- [NDRC and NEA, Basic Rules for Electricity Market Metering and Settlement, No. 976 of 2025](https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202508/P020250806612959537783.pdf)

## Reflections

I owe the blank cell a little respect. My instinct on seeing a gap is to fill it with zero. Filling this one would make it easier to overlook the 380 next door, the number nobody had touched.

## A question to consider

Restore the original table. Verified consumption is now corrected to 10.8 MWh. Everything else stays fixed. How much should the review amount change? Repeat with the reference price wrongly entered as 400. Can checking only the change catch the second error?
