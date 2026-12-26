---
title: "Why did the first window disconnect?"
description: "Copy a simulated recorder configuration and read two connection replies to separate client identity, connection and session."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "EMQX"]
featured: false
draft: false
summaryZh: "复制一份模拟记录员的配置，拿两次连接回执辨认客户端标识、连接与会话的关系。"
---

One window watches cabinet A, another watches B. To save time you copy the first configuration and change only the topic. A reports once and the left window goes dark. Click reconnect and the right window goes dark.

Hold off on tuning the network. These are invented classroom records. Automatic reconnection is off, a person initiates each connection, the broker accepts both configurations and the account may read either topic. What should we have changed when making the copy?

|Window|Subscription|Client ID|Connection|
|---|---|---|---|
|Left|demo/A/temp|reader7|09:00 success|
|Right|demo/B/temp|reader7|09:01 success|
|Left|demo/A/temp|reader7|09:02 success|

## Three successes and two missing rows

Bring in the disconnections. At 09:01 the left client receives reason code `0x8E`. A minute later the right one gets the same code. In MQTT 5.0 that means “Session taken over”.

The broker uses a Client ID to identify the session a connection belongs to. We supplied the same name three times. When the broker accepts a new connection with an ID already connected, it closes the previous connection. This can happen before either program even submits a subscription.

Rename the right client `reader8`. Start both with fresh sessions, subscribe separately and repeat with the connection order reversed. Neither trial should lose a connection to an ID collision. This change offers no help with bad credentials or a broken link. A real client may lose contact before seeing a reason code, so compare the broker’s timeline too.

Could the cabinet number serve as the client ID? Imagine a collector relaying ten cabinets over one connection. Each reading still needs to identify its cabinet. Conversely both windows could watch A at once. Give the business records a cabinet ID and the program instances their own connection identities. The server still needs to verify who is connecting and what they may do.

## Does the subscription outlive the connection?

Keep just the left window. Think of a connection as a phone call. After you hang up, the order you placed might still be on file. A session holds state for a client, including subscriptions. For this experiment we’ll test subscription reuse and leave offline message delivery for another day.

At 09:10 connect `reader7` using MQTT 5.0. Set Clean Start to 1 to start fresh and Session Expiry Interval to 120 seconds to keep the session for two minutes after disconnection. Assume the broker accepts the interval and the client leaves it unchanged at disconnect. Subscribe to A, confirm success and disconnect normally at 09:11 sharp.

At 09:12 the same program returns with its local session state intact and the same ID. Set Clean Start to 0 to request reuse. Keep the interval at 120 seconds. A minute has passed, the broker has been running and nobody cleared the session. Check the Session Present bit in the successful connection acknowledgement, CONNACK. Under these assumptions it should be 1.

Don’t click subscribe yet. Have our paper cabinet report a new value. Can the returning window receive it? If the software automatically subscribes again on every connection, check the connection reply and subscription logs first. A number on the display won’t tell you whether it arrived under an old subscription or a freshly submitted one.

Fold a sheet down the middle. On the left write “Reuse the file on entry?” On the right write “How long to keep it after leaving?” Our first connection has “no” on the left and “two minutes” on the right. Both choices make sense together. Starting fresh can sound as though it also wipes the file on departure.

## Wait another two minutes

Return to the disconnection at 09:11 for a separate trial. This time wait until 09:14 to reconnect, with no intervening connections. The two minutes have elapsed. Even with a request to resume, Session Present will be 0 in the successful reply. Subscribe again and wait for success before sending a new reading.

It’s tempting to request reuse and leave the expiry interval blank. In an MQTT 5.0 CONNECT packet the omitted interval defaults to zero. Without a different interval from the server, the new session ends at disconnection. Older MQTT 3.1.1 tutorials use Clean Session, a single setting combining the two decisions. Check the protocol version before copying.

Those two minutes also give no assurance of recovery across a broker restart. That deserves a separate test of the broker version and session storage in use. Our paper broker stayed up throughout.

## Sources

- [OASIS · MQTT 5.0 sections 3.1 and 3.2](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [EMQX · MQTT Basics](https://docs.emqx.com/en/emqx/latest/develop/mqtt/basics.html)

## Reflections

I like that little table with three successes. Hand it to someone counting successful connections and every job looks done. Hand it to someone watching two windows and they’ll probably just point left and then right. In my next log I’ll save a row for whoever had to leave.

## A question to consider

Disconnect at 09:11 and return at 09:12 with the same ID and expiry interval. This time you forget to change Clean Start from 1 back to 0. What should the reply say? If the window then receives a new reading from A, which record would you check to explain it?
