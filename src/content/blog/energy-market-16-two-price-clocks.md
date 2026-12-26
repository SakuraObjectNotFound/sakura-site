---
title: "The tariff says off-peak. Why is the spot chart spiking?"
description: "Overlay a sample time-of-use schedule and four spot intervals. Read the contract before choosing a price, then measure the error in using an hourly mean."
pubDate: "2026-12-27"
tags: ["Power markets", "Spot market", "TOU", "Retail"]
featured: false
draft: false
summaryZh: "把一张模拟分时价表和四格现货曲线叠起来。从合同和结算时段辨认两种价格，试算一小时平均价会留下多大的误差。"
---

A little after eleven, the phone widget turns green and says off-peak. Beside it the spot chart takes a sharp turn upwards. Send both pictures to a group chat and two camps will probably form. One will tell you to update the app. The other will ask for the contract.

I would join the second group and bring a pen. Copy the whole legend first, especially the faint grey line in the top corner.

## What question is each picture answering?

A schedule can assign certain hours to a price band in advance. Weekends, holidays and seasonal changes may switch the applicable table. The green square says where the widget puts this moment given its selected region, date and customer category. It may even be running last year’s settings.

A spot curve needs more labels. Which market, which node or zone, day-ahead or real-time, which delivery date, and does a timestamp mark the start or end of an interval? Those answers identify what the spike represents. To find out whose bill it reaches, keep reading.

## Give the same hour two fictional contracts

These prices, loads and terms belong to a classroom exercise. They are unrelated to actual provincial quotes. Take one metering point from 23:00 to midnight and four fifteen-minute intervals. Contract A charges a flat 0.30 yuan per kilowatt-hour for the energy component throughout this hour. Contract B passes through each interval price for the corresponding quantity. Omit all other charges.

| Start | Use | Simulated spot price in yuan per MWh | Yuan per kWh |
| --- | --- | --- | --- |
| 23:00 | 5 kWh | 180 | 0.18 |
| 23:15 | 5 kWh | 200 | 0.20 |
| 23:30 | 25 kWh | 800 | 0.80 |
| 23:45 | 5 kWh | 220 | 0.22 |

One megawatt-hour contains a thousand kilowatt-hours. Divide 180 by a thousand to get 0.18. A charges 12 yuan for forty kilowatt-hours. For B the four products are 0.9, 1, 20 and 1.1, totalling 23 yuan. The spike contributes twenty yuan all on its own. Close both pictures and it is still visible in the ledger.

## The average looks so reasonable

The arithmetic mean price is 0.35. Multiply by forty and you get 14 yuan. Where did nine yuan of B’s original 23 go?

Distribute the forty evenly, ten in each interval. B really does charge 14 this time. The little average quietly asked you to use equal quantities in every interval. To describe what the original load actually paid, divide 23 by 40 to get 0.575 yuan per kilowatt-hour. One mean describes prices over equal time periods. The other describes prices experienced by a load.

Swap the quantities in the third and first intervals without moving the price curve. B becomes 4.5 plus 1 plus 4 plus 1.1, or 10.6 yuan. A stays at 12. We have moved cells in a spreadsheet. We have established nothing about production flexibility, equipment headroom, storage losses or other charges.

## Who owns midnight?

The last row in an export may be stamped 00:00 on the next day. With interval-end labels those five kilowatt-hours actually belong to 23:45 through midnight. Grouping by the date printed on the label takes 1.1 yuan away from one day and buys the next an unsolicited midnight snack.

Add start and end columns. One file may say 23:45 while another says 00:00 the next day. Pair price and quantity only if the expanded intervals agree. Check that the four intervals span sixty minutes. For an undocumented file, keep the original labels and ask the publisher before shifting timestamps.

## Who can use the green squares?

The medium and long term market rules issued by China’s NDRC and NEA took effect on 1 March 2026. Article 35 distinguishes entities trading directly from customers for whom grid companies procure electricity. For the first group, time bands and price levels are no longer administratively prescribed. For the second, government pricing authorities use spot price levels when revising bands and adjustments. The first clause does not put every customer on real-time spot settlement. Check the retail package, contract and applicable local rules.

Take a redacted statement. Circle region, customer status and billing month. Locate the terms for the energy charge. Add columns for any indexation share, reference location, cap or floor. A monthly total without interval data leaves half the evidence missing for a calculation like B. It is perfectly reasonable to stop and name the missing column.

## Sources

- [NDRC and NEA · Medium and long term market rules](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20581)
- [NDRC and NEA · Electricity market metering and settlement rules](https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20533)

## Reflections

That green square is a diligent employee. It turns up on time. Before pasting it into a report, I need to ask which year and customer group it works for. The grey line I cropped out of the screenshot had the answer all along.

## A question to consider

Suppose the contract only says half the price follows the market. It omits the reference point, interval and treatment of the other half. Could you quote a definite amount from the table? Which page would you request first?
