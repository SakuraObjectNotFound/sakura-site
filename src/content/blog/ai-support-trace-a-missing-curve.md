---
title: "A temperature chart went blank. Which screen should support save?"
description: "Follow three mock readings from collection to chart. Compare two time zones and give the reader a way to verify the fix."
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Support", "Monitoring"]
featured: false
draft: false
summaryZh: "跟着三条模拟读数核对采集、入库、查询和绘图，试着写一条能让用户当场复查的工单回复。"
---

“Could you refresh the page?”

Save that line for later. One of the settings on the user's screen might change with a refresh. By the time they write back “That worked,” you're left asking them to recreate the whole thing next time it happens.

For a support portfolio exercise, draw a temperature dashboard. At the top are a site, measurement point, time range and time zone. Below them is an empty chart. A small card beside it says “Latest value 26 °C.” Ask a friend to play the user and send only the bottom half of the screenshot. Work over text and see how many exchanges it takes to figure out what happened. All records in this exercise are fictional.

## The part I need is in the crop

Here's one way to open the conversation.

> Please keep the page as it is for a moment. Could you copy the measurement point, date, start and end times and time zone above the chart? Which hours did you want to see in your local time? Feel free to cover the account and site names. A consistent alias will do.

The user wants June 3 from 10:00 to 10:05 in the morning. They're eight hours ahead of UTC. The settings they copy back say T7, June 3, 10:00 to 10:05. Three more letters appear in the corner. UTC. The latest-value card asks for the last record for that point, independently of the chart. Without a timestamp the number alone can't even tell us whether this simulated device sent a message today.

Save those original settings in the ticket before changing anything. Ask your partner for the three read-only records prepared for the demonstration.

| Message | Collected, UTC | Received by reporting store, UTC | T7 |
| --- | --- | --- | --- |
| 71 | 02:01:00 | 02:01:02 | 25 °C |
| 72 | 02:02:00 | 02:02:03 | 27 °C |
| 73 | 02:03:00 | 02:03:02 | 26 °C |

All three are dated June 3. Add eight hours to the last collection time and you get 10:03 in the morning locally. Convert the five minutes selected on the page to local time and you get 6:00 to 6:05 in the evening. All three samples belong to the morning. They could arrive exactly on time and still never appear on that axis.

## Change one thing

Keep UTC, the date and the measurement point. Change the query interval alone to 02:00 through 02:05. The mock query filters on collection time and returns three rows. The line rises from 25 to 27, then drops to 26. Save before and after pictures side by side with the small time zone label intact. Then ask the user to view the same interval in their preferred time zone and check the minutes on the horizontal axis.

Why change the clock times first? When you switch display zones, some pages convert both endpoints to preserve the five minutes you were viewing. Click “Local time” alone and you may still be looking at the very same evening. For relative ranges such as “Last five minutes,” record the actual endpoints at the time of the complaint. Try the same button ten minutes later and you're querying another interval.

For a harder exercise, hide the fault elsewhere. Suppose the range is correct and the panel inspector shows three rows but the chart stays blank. Now look at returned fields, transformations and display settings. Perhaps the demo expects a numeric column and the import stored numbers with their units as text. Check the field type before changing the demo copy. In Grafana, check which inspector view you're in. The data tab can already include transformations, while the query tab helps you inspect the request. A table in a panel screenshot may be several steps away from the database.

If the corrected range still returns zero rows, trace message 72, the middle one. Look it up by ID in the simulated subscription log. Compare the same point and collection time in the reporting store, then check for an extra site filter in the panel request. Wherever it disappears, hand over both the last evidence of its presence and the query conditions at that step.

## A reply the user can check

“The page was showing June 3 from 10:00 to 10:05 UTC, which starts at 6 pm where you are. We found three readings from 02:00 to 02:05 UTC on the same date. Please keep T7 selected and try that second range. The last point should be 26 °C at 10:03 local time. If the chart is still blank, could you save a panel screenshot with the time zone included?”

Ask an AI assistant to shorten the reply and see which words go. Lose one time zone and the two ten o'clocks are easy to confuse again. Change “we found three readings” to “the device was online all day” and those three rows have to account for a whole day. Keep a space in the portfolio for the user's check. The demo found the readings. The screen at the other end still has to draw them.

## Sources

- [Grafana dashboard time ranges and time zones](https://grafana.com/docs/grafana/latest/visualizations/dashboards/use-dashboards/)
- [Grafana panel inspector data and query views](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/panel-inspector/)

## Reflections

I like cropping the clutter from my screenshots, too. Those three little letters beside the clock happen to be the only words in the picture that can tell someone where each of us is in the day.

## A question to consider

Another chart shows only one point. The inspector shows three distinct collection times and the panel averages readings in five-minute groups. What temperature might that single point show? Which panel setting would you ask the user to save if they want to see the rise in the middle?
