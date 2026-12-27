---
title: "Two minutes averaged 28 °C. Which deserves a closer look?"
description: "Reduce twelve simulated temperatures to two points, calculate means, maxima and counts, and interpret the timestamps."
pubDate: "2026-12-27"
tags: ["Energy cloud", "InfluxDB", "Flux"]
featured: false
draft: false
summaryZh: "把十二笔模拟温度压成两个点，亲手算出平均、最高和样本数，再读懂聚合点旁的时间。"
---

Two nearly identical lines in a shift report.

From 09:00 to 09:01 the inlet averaged 28 °C. From 09:01 to 09:02 it averaged 28 °C again. One stroke joins those points. You hardly need a ruler.

You can retrieve one minute of original readings. To look for a sample much higher than its neighbours, which minute would you pick? Write it in a corner. The invented values below come from no equipment and specify no operating limits.

## Twelve readings become two

One probe reports every ten seconds. A minute contains the samples from its start up to but excluding the next minute. Each row has six. Column headings are seconds into that minute and all temperatures are in degrees Celsius.

|Start|00 s|10 s|20 s|30 s|40 s|50 s|
|---|---|---|---|---|---|---|
|09:00|26|26|38|26|26|26|
|09:01|28|28|28|28|28|28|

Five lots of 26 and one 38 give 168. Six lots of 28 give the same total. Divide each by six. Whichever minute you picked, those two means could never have justified the choice.

Replacing dense samples with fewer points at longer intervals is downsampling. It’s useful for fitting a whole day into an overview. The particular summary we chose lost the distinction we need to find the highest reading.

Add two columns. The first row has a maximum of 38 and a count of six. The second has a maximum of 28 and a count of six. Now we have a reason to retrieve row one. Add the minimum too. The first row spans twelve degrees and the second spans zero. Quite a difference underneath a flat line.

## Which time goes beside 38?

Use Flux in InfluxDB OSS 2.x. Suppose we already selected the measurement, cabinet, probe and temperature field, leaving one input table for one probe over exactly those two minutes in UTC. Lay out the twelve cells as twelve rows with a sample time in `_time` and a temperature in `_value`. Call the selected input `samples`. These two lines show only the calculation. Running them on their own would leave the input undefined. For a paper run, follow the arrows. Group by one minute (`1m`), then use `mean` for the average or `max` for the highest reading.

```flux
samples |> aggregateWindow(every: 1m, fn: mean) |> yield(name: "average")
samples |> aggregateWindow(every: 1m, fn: max) |> yield(name: "highest")
```

The function gives aggregated values a timestamp from the window’s ending boundary by default. The first window ends at 09:01:00, so 38 may have 09:01:00 beside it. Yet the original table has 28 at exactly that time. Heading both columns simply “time” invites a long investigation.

To find the peak sample’s time, return to the original window. The cell holding 38 gives 09:00:20. To show that directly, preserve the original sample time of the maximum during summarisation. With tied peaks, specify whether to keep the first, the last or both times. Relabelling a point with the window start still won’t get you to second twenty.

## Remove a card and try again

Cover the sample at second twenty in row one to simulate a delayed message. The remaining five readings all show 26. Their mean and maximum are both 26. Even the maximum cannot tell you an unusual sample went missing.

Fortunately we kept a count. At one reading every ten seconds we expect six distinct sample times in a full minute. Mark the window one short. Resist filling the gap with zero. Five lots of 26 plus zero, divided by six, give about 21.67 °C. Nothing in the raw table was that low. A missing delivery has produced a cooling trend on paper.

Add one extra copy of the ten-second card to the five remaining slips and we have six again. Check the expected seconds and twenty is still absent. A count can prompt a closer look and still be fooled. With irregular samples a time-weighted mean can also differ from a simple sample mean. These rows demonstrate the latter.

For a two-minute summary in the missing-sample trial, five lots of 26 and six of 28 total 298. Divide by eleven to get about 27.09. Averaging the two means, 26 and 28, gives only 27. Those sample counts tell us how much weight to give each mean.

## Six messages came in. What do we divide by?

Watch one simulated probe for a minute. The clocks agree and the probe hasn’t restarted. Starting at 11:12:00 it samples every 10 seconds, numbering the readings 91 through 96. We go by sample time. At exactly 11:13:00, reading 97 starts the next minute.

At 11:13:00 the receipt log already has six messages for the minute just ended. Run a finger down the table. Which numbers can go into the mean?

|Sequence|Temperatures received (°C)|
|---|---|
|91|18|
|92|16 and 34|
|93|Nothing yet|
|94|20|
|95|20|
|96|22|

For this exercise, count identical copies once. The two values for 92 disagree, so set both aside until verified. The four usable readings give a mean of 80 ÷ 4 = 20 °C. We’re two short, but only 93 has no entry in the log.

At 11:13:05, reading 93 arrives. At 11:12:20 the probe measured 30 °C. The message is late and the sample still belongs to the original minute. The revised mean is 110 ÷ 5 = 22 °C. If you wrote “two lost” a moment ago, how would you amend that note?

Suppose an independent record from the probe confirms that reading 92 was 34 °C. What are the highest reading and the mean for that minute now? Multiply your new mean by 6 and subtract 110. You should get back the reading you just verified.

Try [Sample deduplication & windows](/tool/energy/#events) with the times above. Give 92 two rows with the same sample time. Put `91,92,93,94,95,96` on the expected list. Add the late reading and check which list changes.

## How long did a high reading last?

With the table intact we saw 38 at twenty seconds and 26 on either side. We have no record of the rise between ten and twenty or the fall between twenty and thirty. “One sample at 38” is supported. A claim that it lasted ten seconds needs evidence between readings. Explaining the value would take further information about the probe and equipment.

## Sources

- [InfluxData · Flux aggregateWindow and timeSrc](https://docs.influxdata.com/flux/v0/stdlib/universe/aggregatewindow/)
- [InfluxData · Flux range boundaries](https://docs.influxdata.com/flux/v0/stdlib/universe/range/)

## Reflections

At the start I’d have chosen the first minute. Now I can admit it was simply first on the page. A column for the maximum would give my choice a firmer basis than typesetting.

## A question to consider

Change row one to 26, 32, 32, 26, 26, 26. Calculate the mean, maximum, minimum and count. Now put the higher readings first and last and calculate again. What else must the report keep to tell whether the higher readings were adjacent?
