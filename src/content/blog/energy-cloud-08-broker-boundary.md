---
title: "Does a simulated cabinet need EMQX alongside RabbitMQ?"
description: "Follow six events through three designs, checking RabbitMQ 4.2 MQTT plugin support, shared subscriptions and acknowledgements."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "RabbitMQ", "EMQX"]
featured: false
draft: false
summaryZh: "让同样六笔数据走三种纸上方案，核对 RabbitMQ 4.2 MQTT 插件能力、共享订阅和确认范围。"
---

Suppose a backend already has RabbitMQ distributing nightly report jobs to two workers. Tomorrow a simulated storage cabinet joins. One proposal is to use the broker we own. Another calls for EMQX because the cabinet speaks MQTT.

Both proposals can put an arrow on a diagram. Write product names on the back of a sheet and leave the front for requirements. The cabinet sends six temperatures an hour. Two writers together need six readings. An auditor also needs six. Nightly reports must continue. Which protocols can the three newcomers actually speak?

## Who can change the subscription?

In round one all three use MQTT 5.0 only. Both writers must retain `$share/write/demo/A/temp` unchanged. The auditor takes the same readings through another group. The simulator publishes to `demo/A/temp` at QoS 1. Everyone has a distinct client ID, subscribes first and stays online. Ignore retries.

Turn the sheet over. RabbitMQ 4.2 offers an MQTT plugin supporting many MQTT 5.0 features. Keep reading through the limitations. This version lacks MQTT shared subscriptions. Our existing writer filter fails that requirement. EMQX documents this form of grouping. It can take the cabinet publications, split six between the writers and deliver six to the checking group. The existing backend can keep sending report jobs. Those two systems may have no need to forward messages between them.

Change one input. If the device insists on MQTT 5.0 QoS 2 publications, RabbitMQ 4.2’s plugin lacks that feature too. Its documentation specifies a disconnect with reason code 155. Older protocol versions receive different treatment. Keep the version number on this conclusion and revisit the limitations at upgrade time.

## The backend already reads queues

In round two the backend can change. The cabinet still uses MQTT 5.0 at QoS 1. The writers and auditor can use AMQP 0-9-1, the messaging protocol already in use at the backend. Draw one box for a RabbitMQ exchange and two queues beside it. The exchange routes messages. The queues hold them for the workers. Draw a line from the exchange to a queue. This binding needs a rule. Which readings should go that way?

The plugin maps this simple topic to `demo.A.temp`. Enclose the exchange and queues in a circle for one virtual host, a logical division within RabbitMQ. Inside it, bind a writing queue and a checking queue to the plugin’s topic exchange with that routing key before publishing. Both writers consume the writing queue. The auditor consumes the other queue alone. Assume correct permissions and routing, with each delivery handled successfully once. Six publications give each queue six messages, six for the writers together and six for the auditor.

The receiving arrangement changed. Give each writer its own queue with the same binding and you have six extra writing jobs. Put the auditor on the writing queue and it takes work away from the writers. Count queues before counting machines.

We deliberately gave cabinet A a simple name. If an existing ID contains a dot, a backend splitting the translated name on dots may see two levels where we meant one ID. The plugin documents this limitation. Include old names with punctuation in the simulated tests alongside tidy new examples.

## Who can vouch for another hop?

On a third sheet EMQX accepts the device messages and a forwarding program publishes to RabbitMQ for existing consumers. Both ends keep their familiar protocols. Give the forwarder a log for incoming event IDs, forwarding outcomes and the business records that ultimately contain them.

Suppose event six reaches the forwarder and then gets a mistyped routing key that matches no queues. RabbitMQ can still issue a positive publisher confirm. With AMQP 0-9-1 mandatory publishing, track returned unroutable messages too. Counting confirms alone could suggest six successes when only five records reached storage. Consumer acknowledgements cover another leg and should follow the agreed processing step.

Round one froze the subscriptions, round two allowed backend changes and round three retained interfaces on both sides. Each additional hop needs someone to find the missing six. To compare cost or speed, replay the same numbered events and record versions, acknowledgement policies, retries, completion times and maintenance responsibilities. Six events on paper can eliminate incompatible options. They cannot tell us which system is faster.

## Sources

- [RabbitMQ 4.2 · Exchanges and bindings](https://www.rabbitmq.com/docs/4.2/exchanges)
- [RabbitMQ 4.2 · MQTT Plugin and limitations](https://www.rabbitmq.com/docs/4.2/mqtt)
- [RabbitMQ 4.2 · Consumer Acknowledgements and Publisher Confirms](https://www.rabbitmq.com/docs/4.2/confirms)
- [EMQX · MQTT Shared Subscription](https://docs.emqx.com/en/emqx/latest/get-started/messaging/mqtt-shared-subscription.html)

## Reflections

“Can the backend change?” sounded like a small administrative detail. It took more room than the largest box on the diagram. An eraser can remove a box. Changing how a program receives work while it keeps delivering reports takes someone willing to own the change.

## A question to consider

Tomorrow the auditor will be offline for an hour and must receive all six readings generated that hour on return. Every design assumed continuous connectivity. Pick one and specify storage before disconnection, expiry conditions and six IDs to check upon return. What still needs a version-specific documentation check?
