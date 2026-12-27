---
title: "How did four probes produce 5,760 series keys?"
description: "Try the event ID as a tag and as a field, then count a day of series keys to see what convenient filtering costs."
pubDate: "2026-12-27"
tags: ["Energy cloud", "InfluxDB", "TSM"]
featured: false
draft: false
summaryZh: "把事件号分别放在标签和字段里，手算一天出现的序列组合，看看查询方便的代价落在哪里。"
---

Build a catalogue for a small records room. Two simulated cabinets, A and B, each have an inlet and an outlet probe. Four cards arrive every minute. The keeper gives you four drawers, one per probe. On the way out she remembers that every card has a unique event ID. Could we put the number on the outside too, just in case someone asks for it?

Count the drawers before agreeing. Any change to the outside label requires a new drawer. Cabinet A’s inlet reports at eight and again a minute later. Nothing has moved, yet the second card needs a new home.

## Lay out six cards

We’re using the storage model in InfluxDB OSS 2.x. Fix the measurement at `air` and follow one temperature value. Tags are names and values useful for filtering, such as cabinet and probe. Combine the measurement with the complete tag set to form a series key. Series cardinality here counts distinct keys present in the data under consideration.

Cover the last two columns of these simulated cards and find repeated cabinet and probe combinations.

|Sample time|Cabinet|Probe|Event|Temperature (°C)|
|---|---|---|---|---|
|08:00|A|Inlet|E01|26|
|08:00|A|Outlet|E02|28|
|08:00|B|Inlet|E03|25|
|08:00|B|Outlet|E04|27|
|08:01|A|Inlet|E05|26|
|08:01|A|Outlet|E06|29|

Sampling time stays out of the tags. The first four each take a drawer, the fifth returns to drawer one and the sixth to drawer two. Six points, four keys. Add event ID to the tags and E05 differs from E01. Six cards now take six drawers.

Extend to a full day. Each probe sends 1,440 cards, giving 5,760 in total. With stable cabinet and probe names the first design still has four keys. The second has 5,760. Keep issuing previously unseen IDs tomorrow and two days together give 11,520 keys in the second design.

## Write the number inside

These are alternative designs for one reading with millisecond precision. Draw a vertical line at the first space in each line of protocol. The measurement and tags are on the left. Fields start on the right. Where is E01?

```text
air,cab=A,event=E01,probe=inlet celsius=26.0 1751356800000
air,cab=A,probe=inlet celsius=26.0,event="E01" 1751356800000
```

The first gives the event a tag. The second uses a string field. Both keep the number. If people usually ask about the morning at A’s inlet, cabinet and probe make useful filtering tags. Occasional lookups of E01 remain possible as a field, without the same tag index. Narrow the cabinet and time first to reduce the search.

If support staff routinely have only an event ID and no date or cabinet, the second design has its drawbacks. A separate lookup could map IDs to cabinet and time. It brings another write and another consistency check. Ask how often the request occurs and what delay matters before agreeing to maintain another catalogue.

These catalogues assume a timestamp distinguishes each sample from one probe. If two events arrive within a second and only whole seconds survive the handover, moving a distinguishing event ID out of the tags may merge two points. Look for ties before changing the catalogue.

## Two different counts

Count combinations that actually appear. Give A a permanent east tag and B a permanent west tag. Two region values still leave four probe combinations. A cabinet cannot create keys in places it never visited. Move A west tomorrow and both the old and new combinations count across two days.

Then consider storage. Highly variable indexed tags can add memory pressure. InfluxDB lists unique identifiers among common causes of high cardinality. The ratio between four and 5,760 cannot predict disk usage. Both designs store the same temperature count. Fields, indexes and compression require measurement.

For a comparison, take two empty test buckets with identical retention. Replay the same day using consistent field types and batches. Verify point counts and compare series cardinality. Test a one-hour cabinet query and a lookup by event ID alone. Record data read and time taken for each. Our arithmetic predicts distinct keys only. It says nothing about machine performance.

## Sources

- [InfluxDB OSS 2.x · Series keys and points](https://docs.influxdata.com/influxdb/v2/reference/key-concepts/data-elements/)
- [InfluxDB OSS 2.x · Schema design](https://docs.influxdata.com/influxdb/v2/write-data/best-practices/schema-design/)
- [InfluxDB OSS 2.x · Resolve high series cardinality](https://docs.influxdata.com/influxdb/v2/write-data/best-practices/resolve-high-cardinality/)

## Reflections

With four drawers I had to bend down and leaf through cards. Later every card had a drawer of its own. The labels looked impeccable. The first job on opening the room the next morning was to order more furniture.

## A question to consider

Add a tag for “normal” or “review”. Only A’s outlet moves from normal to review today. The other three remain normal and event IDs stay in fields. How many keys appear today? If every probe is normal tomorrow, how many appear across both days?
