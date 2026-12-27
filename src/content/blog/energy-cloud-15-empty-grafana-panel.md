---
title: "A blank Grafana panel and a missing 26 °C reading"
description: "Trace a known point through the requested time range, filters, transformations and drawing settings of a Grafana panel."
pubDate: "2026-12-27"
tags: ["Energy cloud", "Grafana", "InfluxDB", "Flux"]
featured: false
draft: false
summaryZh: "沿着一条已知记录逐项核对查询时间、筛选、变换与画点设置，给空白面板留下排查凭据。"
---

The inlet probe from our first exercise once reported 26 °C. Bring it back. You have a subscription log, a small table retrieved from a test database and a screenshot of a Grafana panel. Under the legend there isn’t a line in sight.

Leave the cabinet alone. Turn the screenshot over and write “Find 41”. Widening the time range and selecting every cabinet might put something on the chart. Today we have a narrower job. Point out cabinet A’s reading 41 to the next person.

## Pin the evidence to an instant

This simulated investigation uses a Grafana time series panel with a panel inspector, an InfluxDB OSS 2.x data source and Flux. Menu names vary by version and language. Assume permission to view the test data and inspect queries. All times initially refer to 1 July 2025 UTC.

|Sample time|Cabinet|Position|Sequence|Temperature (°C)|
|---|---|---|---|---|
|02:00:00|A|inlet|41|26|
|02:12:00|A|inlet|42|27|
|02:12:00|B|inlet|41|26|

The second cabinet also submitted a number 41 at the same temperature. Circle the target. The subscriber logged receipt at 02:00:03 while the database stored sampling time. Write down those three seconds so you don’t reject the correct row on the hour.

Record the dashboard range, time zone, cabinet and position while the panel is blank. Open Inspect from the panel menu. On supported panels, review the query request and response. The query editor also offers Query inspector. Change conditions on your own test copy. Preserve the original screenshot and settings so you can reproduce the blank.

## Three ways to empty a chart

First select the correct source, probe and cabinet A. Let the panel follow the dashboard range from 01:59 to 02:00. Flux `range` includes the start and excludes rows exactly at the stop. Number 41 sits right on the doorstep. Move only the end to 02:01. Expect one temperature from A in the response.

Second, keep 01:59 through 02:01 and select B in the cabinet variable. Read the actual condition sent after variable substitution. It should name B. Our table has no B reading in those minutes. If someone expands the end to 02:15 and celebrates seeing 26 and 41, ask them to read out the cabinet name too. Restore A and the two-minute window.

Third, keep querying A’s one point. Add a panel transformation keeping only temperatures strictly greater than 26. First check the query response. There’s 26. Now look at Data in the inspector. It shows data after transformations, leaving an empty table here. Change the condition to greater than or equal to 26 or temporarily remove that transformation in the test copy. Does the row return?

Keep two counts on paper. Every query starts at 01:59 and returns raw temperature rows. With no temperature transformation, keep every row.

|Cabinet|Stop|Temperature filter|Response rows|Rows after transformation|
|---|---|---|---|---|
|A|02:00|None|0|0|
|A|02:01|None|1|1|
|B|02:01|None|0|0|
|A|02:01|Above 26 °C|1|0|
|A|02:01|At least 26 °C|1|1|

Run these trials separately, starting each from a known one-row result. Changing the time, variable and transformation together could bring the chart back without telling us what needs fixing tomorrow.

## A row of data and still no line

The inspector shows a timestamp and a numeric temperature, but there’s only one point in range. A line-only display with hidden points has nowhere to draw a segment. Set Show points to Always in the test panel or switch briefly to a table and look for the row on the hour. If the returned value is the text “26 °C”, separate value and unit. Plot a number and let the panel display its unit.

One kind of blank doesn’t belong in this guessing game. If the inspector reports access denied, invalid query syntax or a timeout, investigate permissions, the expression or connectivity first. A request with no valid response cannot count as a successful query returning zero rows. Share only necessary times, filters, error categories and counts. Full requests may contain internal addresses or identity details.

## Turn the page back over

Leave instructions someone can reproduce. Select A’s inlet, UTC 01:59 through 02:01 and the unaggregated temperature. One row returns and one remains after transformations. With points visible, the display shows 26 on the hour. Check the sequence number in the original record at that probe and time. Move the end back to 02:00 and the response has zero rows. The next person can find 41 and make it disappear again.

If the dashboard used “last fifteen minutes”, hand over the absolute start and end times from that day. The same relative range tomorrow gives tomorrow’s fifteen minutes. Include the date and the time zone to let people in different places inspect the same row.

## Sources

- [Grafana · The panel inspect view](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/panel-inspector/)
- [Grafana · Time series and Show points](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/visualizations/time-series/)
- [Grafana · Dashboard time ranges and time zones](https://grafana.com/docs/grafana/latest/visualizations/dashboards/use-dashboards/)
- [InfluxData · Flux range start and stop](https://docs.influxdata.com/flux/v0/stdlib/universe/range/)

## Reflections

My first instinct on seeing a blank chart is to widen the range. Having seen B’s row, I realise how easily that trick could let me go home early. A working chart makes a pleasant handover. Keeping the blank one too tells tomorrow’s reader whom we were looking for.

## A question to consider

Switch the display to UTC+8 and find A’s number 41 again. What are the local times for the two-minute window? If the query response and Data each have a row but the chart has no visible point, which two display conditions would you check? How would you rule out B’s identically numbered sample?
