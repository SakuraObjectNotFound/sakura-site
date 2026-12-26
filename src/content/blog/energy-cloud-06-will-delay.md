---
title: "What time belongs on a disconnect report?"
description: "Work from the last MQTT packet to a Will publication and try resuming the session partway through."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "EMQX"]
featured: false
draft: false
summaryZh: "从最后一个 MQTT 报文算到遗嘱发布，再把重连放进这段时间，辨认通知能说明的事实。"
---

Give this simulated shift entry a headline.

“At 12:01 the duty display received a message saying the collector for cabinet A was offline.”

“Cabinet A shut down at 12:01” could send someone on a wasted trip. The entry names the program reporting on A. And how could that program predict it was about to lose contact and still send a letter right on time?

## Write the letter in advance

An MQTT 5.0 client can leave a message with the broker at connection time for publication under specified disconnection conditions. The protocol calls it a Will. Our simulated collector chooses `demo/A/link` and the words “Collector connection interrupted”. The duty display already subscribes to that topic.

The payload is ready when the client connects. Put the current time in it and you might record eight in the morning. If the broker forwards it unchanged at noon, a reader might infer a four-hour delay. Give the letter a connection identifier. Get the time the broker detected the break from a separate broker log.

A normal exit with a DISCONNECT reason code of zero removes the pending Will. A display that also needs to show a planned end of collection needs a separate departure notice. For today assume an abnormal interruption, a running broker, an online subscriber and negligible forwarding time.

## Divide up a minute

Write Keep Alive on one sheet. Here its effective value is 30 seconds with no server override. Even when idle a client can send ping packets to keep in touch. A probe reporting once every ten minutes might have many MQTT packets between readings. Look up the last temperature and the last word from the client separately.

On another sheet write Will Delay Interval, 15 seconds. That gives the session a little time to recover after the connection closes. Set the Session Expiry Interval to 120 seconds. Put the sheets in order.

|Broker clock|Simulated event|
|---|---|
|12:00:00|Last MQTT control packet from the collector|
|12:00:45|Silence continues and the broker closes the connection on timeout|
|12:01:00|No recovery, the delay ends and the broker publishes the Will|
|12:02:45|The session expires if still unrestored|

Where did 45 seconds come from? With a nonzero Keep Alive the server’s timeout limit is one and a half times the effective value. Thirty times 1.5 gives 45. We assume no earlier network error and a broker acting at that limit. Add 15 seconds from connection closure to reach a full minute. A real link can signal closure earlier, and delivery to the screen takes time. Receipt time alone can’t tell you when a plug came loose.

## Five seconds early, five seconds late

Rerun the timeline. At 12:00:55 resume the same session with the original client ID and Clean Start set to 0. Confirm the old state was used. Ten seconds have passed since closure, with five left before publication. The pending Will is cancelled. The screen hears nothing about a ten-second gap that really happened.

Try again with recovery at 12:01:05. The notice has gone out. If the new connection sends an online message, show the connection IDs and broker times for both events. A late offline notification could otherwise overwrite a more recent recovery.

Finally shorten the session expiry interval alone to five seconds and leave the client disconnected. Closure is still at 45 seconds. The session ends before the 15-second delay runs out, so the broker handles the Will at 50 seconds. Suppressing short interruptions with a delay requires a session that lasts long enough.

## Fill out the shift report

We can enter a broker timeout at 12:00:45 and a notice on screen at 12:01. Give them separate boxes. The records say nothing about continued cabinet operation or local storage of samples. Mark those questions open so the next shift knows which records to seek.

## Sources

- [OASIS · MQTT 5.0 Keep Alive, Will and Session Expiry](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [EMQX · MQTT Advanced, Will Messages](https://docs.emqx.com/en/emqx/latest/get-started/mqtt-advanced.html)

## Reflections

I like putting those ten seconds back into the record. The screen stayed silent while the network report gained a reconnect. Both record keepers did their jobs. Trouble begins when a form gives them just one box for “disconnects” and asks them to reconcile totals at month end.

## A question to consider

The last temperature arrived at 11:58 and the last ping at 12:00. Add a reminder for three minutes without a new temperature. Reuse the 12:00:55 recovery trial and delay the next temperature until 12:01:20. Draw the two notification timelines. Which one would lead you to investigate sensor data?
