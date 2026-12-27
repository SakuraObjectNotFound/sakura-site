---
title: "Following a 26 °C reading from a cabinet to a chart"
description: "Trace one simulated reading through an MQTT subscription, a database lookup and a dashboard time range."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "InfluxDB", "Grafana"]
featured: false
draft: false
summaryZh: "拿一条模拟温度，依次核对 MQTT 订阅记录、数据库里的点和仪表盘的时间范围。"
---

The display on the air conditioner remote changes from 25 to 26. There’s a door between you and the unit, and you heard no beep. Would you put 26 in the box marked “current room temperature”?

I’d hesitate even to press the button again. One more tap on the plus sign and the little display in my hand will read 27. How many signals reached the unit, and how warm the room is, will take separate evidence.

Put away the remote. For our first look at energy storage data, a fictional probe at the air inlet of a cabinet will send a reading. Nothing is connected to equipment. All the records in this exercise are invented. Draw three boxes on paper for receipt by a subscriber, retrieval from the database and visibility on a dashboard. Tick each one as evidence comes in.

## Give the reading a name

A cabinet can have several probes. A few days from now, who will remember where someone measured “26 degrees”? Call the inlet on cabinet A `A/inlet`. Put `demo` at the front to distinguish the exercise and the quantity at the end.

```text
demo/A/inlet/temperature
{"seq":41,"at":"2025-07-01T02:00:00Z","celsius":26}
```

The first line names the topic. The second is the message content, or payload, written in JSON. Read `seq` as the sequence number, `at` as the sampling time and `celsius` as the temperature in degrees Celsius. Keeping them separate lets a subscriber select a topic before it has to interpret a reading. Sequence number 41 is local to our exercise. The Z on the timestamp indicates Coordinated Universal Time (UTC). This 26 is a simulated measurement. The remote displayed a setting. The units agree even if you put the value in the wrong box.

The programs agree on rules for exchanging messages. We’ll use a protocol called MQTT, version 5.0, with EMQX as the broker, the program that receives and routes messages. Have a recorder connect, subscribe to that exact topic and wait for confirmation of a successful subscription. Then have another program publish. Give each a different client ID, keep both connected and leave retained publishing off. The order matters. We’d hate to finish calling out the readings while the recorder is still pulling up a chair.

## Put each receipt where it belongs

Suppose the publisher reports completion. Leave the pencil down for a moment. Here is a line from the recorder.

```text
02:00:03Z  demo/A/inlet/temperature  seq=41  celsius=26
```

The topic, sequence number and value agree. Tick the first box. The sample was taken on the hour and logged three seconds later. To blame the network for all three seconds, we’d need to check both clocks, any queues along the way and when the program writes its log.

Have the recorder save the samples in a time series database, InfluxDB OSS 2.x. It groups data in containers called buckets. Pick a test bucket just for this exercise. Group these points in a measurement called `air`, use the cabinet and position for filtering, and store temperature and sequence number as fields. Use the sampling time as the point timestamp. Query that cabinet and position from one minute before the hour to one minute after it. Here’s a simplified, simulated view of the result.

|Sample time (UTC)|Cabinet|Position|Sequence|Temperature (°C)|
|---|---|---|---|---|
|02:00:00|A|inlet|41|26|

Now we can tick the second box. A log line at three seconds past the hour saying “about to write” would have left it blank. This table also tells us nothing about the instant the write completed. Measuring that delay takes another record.

Suppose cabinet B also reports 26 degrees on the hour and happens to start numbering at 41. Someone forgets to filter by cabinet and returns with a screenshot cropped to hide the second column. Take back the tick even if every other column matches. Both cabinets can have their own number 41.

The same applies when working backwards. If a chart legend just says “temperature” and hovering over the point doesn’t tell you where it came from, restore the cabinet and probe to the query result. Two short labels save a surprising amount of guesswork when another dozen series appear.

## A point goes missing

Set a Grafana dashboard to 02:10 through 02:15 UTC that day. Let the panel use the dashboard range and filter for cabinet A’s inlet. There’s only one point in our example. No averaging or filling gaps. Open a table view. It’s empty. Would you erase either tick?

Move the start to 01:59 and leave the end where it was. On paper, one row should appear. For a line chart, make sure points are visible. A lone point has no neighbour to draw a line to. A table can save you a fight with the drawing settings.

Add a second sample to the exercise, 27 °C at 02:12 from the same location, sequence 42. Restore the original five minutes. A neat 27 now appears on screen. Anyone looking for number 41 still has to go back. There are twelve minutes between seeing a reading and finding the one we came for.

## Sources

- [EMQX · MQTT clients, topics and brokers](https://docs.emqx.com/en/emqx/latest/get-started/messaging/mqtt-concepts.html)
- [EMQX · Publish and Subscribe](https://docs.emqx.com/en/emqx/latest/get-started/publish-subscribe.html)
- [InfluxDB OSS 2.x · Line protocol](https://docs.influxdata.com/influxdb/v2/reference/syntax/line-protocol/)
- [Grafana · Use dashboards](https://grafana.com/docs/grafana/latest/visualizations/dashboards/use-dashboards/)

## Reflections

That beep is wonderfully economical. I hear it through a door and put the remote down. By box three I realised I was giving the software a much easier ride. One point on a chart and I was ready to declare success before checking the cabinet. Having to name the reading that made it through slows my pencil down.

## A question to consider

Keep the sampling time of number 41 on the hour but let it reach the recorder at 02:11. Two databases use sampling time and receipt time respectively. With the range still set to 02:10 through 02:15, how could you tell which clock each database uses from the two result tables and the subscription log?
