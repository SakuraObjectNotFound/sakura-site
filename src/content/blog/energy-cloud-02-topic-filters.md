---
title: "Two slashes and a missing cabinet ID"
description: "Sort seven simulated publications by hand to see what the two MQTT subscription wildcards pick up."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "EMQX"]
featured: false
draft: false
summaryZh: "把七张模拟报文按主题分堆，试出 MQTT 的加号和井号各能收进哪些消息。"
---

Cut seven slips of paper and write one name on each. Ask a volunteer to collect the inlet temperatures for cabinets A and B. A second volunteer hands over the slips in order. Tick the corner of each one you would keep.

```text
1  demo/A/inlet/temperature
2  demo/B/inlet/temperature
3  demo/B/outlet/temperature
4  demo/B/inlet/temperature/raw
5  demo//inlet/temperature
6  demo/a/inlet/temperature
7  demo/B
```

You probably kept the first two. So did I. Now hand an MQTT broker the subscription `demo/+/inlet/temperature`. Keep your slips face down until the broker has made its selection.

## The plus sign gets a seat of its own

This subscription pattern is a topic filter. Under MQTT 5.0 the publisher uses a concrete topic name and the subscriber may put wildcards in its filter. Assume a server that supports wildcard subscriptions and grants ours. The seven publications arrive afterwards, with no old messages in the mix. Count matching names for now. Delivery counts are a separate matter.

Move one cell to the right at every slash. Cell one holds `demo`, three is the inlet and four is temperature. A plus sign in cell two matches exactly one level. Line up slips one and two. Each cabinet takes one cell, so both match. Three has an outlet in cell three. Four has an extra cell at the end. Set those two aside.

Read five slowly. Before you can say a word after the first slash, the next slash arrives. Cell two exists. It just happens to be empty. MQTT permits an empty level and the plus sign matches it. The lowercase letter on six also occupies a whole cell. The plus sign has no idea whether we own a cabinet with that name. Seven ends two cells short. Turn the slips over. You have 1, 2, 5 and 6.

Now rewrite five as `demo/inlet/temperature`. Removing a slash shifts the inlet to level two and temperature to level three. Our filter no longer matches. Resist the urge to tidy up adjacent slashes in a log.

## A separate subscription for cabinet B

The recorder wants to see everything coming from B. Cancel the previous subscription, use `demo/B/#` and publish all seven again. The hash sign occupies the entire final level. It can match several more levels, or none at all. Two, three and four get through. The last slip, with just a category and a cabinet, also qualifies.

You might try `demo/#/temperature` to skip any number of levels in the middle and require temperature at the end. The filter itself is invalid. No level can follow the hash. In `demo/B+/inlet/temperature`, the B and the plus sign are fighting for the same seat. To group cabinets by a prefix, give the group a level of its own or have the receiving program check the IDs.

It’s easy to remember the rule a little too well and expect a lone hash to catch everything. A filter starting with a wildcard won’t match names beginning with a dollar sign. Permissions still matter for ordinary names too. The seven invented slips will do for this exercise. Leave any live systems alone.

Lay the two rounds side by side. Number two appears in both. What if we kept both subscriptions on one connection and published slip two again? Counting levels can no longer answer how many copies will arrive. MQTT 5.0 lets the broker combine overlapping matches for a single client or make additional deliveries. Two independent matches don’t guarantee two copies of one publication.

Keep the rounds separate. To check the paper exercise with software, start a fresh session each time with only that round’s filter and put a slip number in every payload. Then even seven identical temperature values are easy to tell apart.

## What happens to the extra slips?

Read the original assignment again. With just A and B on the roster, two exact subscriptions are easy to explain. With dozens of cabinets, the original plus sign starts to look attractive. Use it and have the receiving program check the second cell against the roster character by character. Set the empty ID and the unknown lowercase ID aside for inspection, preserving the topic and receipt time. Converting everything to uppercase might merge two genuinely different cabinets.

Ask for two counts at the end. Four names matched and two were admitted to the temperature table. The difference gives you two cases to investigate in the program that builds the topics. A report of “two successes” alone leaves you unable to say whether slip five was sent, received or deliberately set aside.

## Sources

- [OASIS · MQTT 5.0 section 4.7, Topic Names and Topic Filters](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [EMQX · Use Topics and Wildcards](https://docs.emqx.com/en/emqx/latest/get-started/topics-and-wildcards.html)

## Reflections

When I said “collect both of these”, I silently added “and only these two”. One plus sign handed the missing half of my instructions back to me. I’ve grown rather fond of the slip with the missing cabinet ID. It was courteous enough to leave the blank exactly where it belonged.

## A question to consider

Add `demo/B/` and `demo/B/inlet`. Take just those two slips and numbers two and seven. Try `demo/B/+` and `demo/B/#` separately. How could you lay out the results to show the difference between an empty level and an absent level?
