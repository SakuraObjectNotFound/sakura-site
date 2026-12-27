---
title: "One reminder, two work tickets"
description: "Trace two reports through MQTT acknowledgements and test how a ticket writer handles duplicates and conflicts."
pubDate: "2026-12-27"
tags: ["Energy cloud", "MQTT", "QoS"]
featured: false
draft: false
summaryZh: "从两次相同的模拟上报看 MQTT 的确认范围，给重复投递和重复上报各留一份证据。"
---

You have a ledger. Every request from a simulated cabinet to check a probe gets a line. Two slips arrive a second apart, with the same cabinet and the same words. Enter one line and you might miss a job. Enter two and tomorrow two people may turn up holding the same photograph.

Turn the slips over. Both say the send succeeded. One volunteer would change the way messages travel. Another would change the ledger. Let’s give each idea a test that can survive a second run tomorrow.

## Who said “received”?

For MQTT 5.0 draw one arrow from the cabinet simulator to the broker and another from the broker to the ticket writer. Label each separately with its quality of service, or QoS. If a publisher uses 1 and a single matching subscription is granted 0, the second leg normally uses 0. For now assume one ordinary matching subscription and set both legs to 1.

At level 0 the protocol sends without waiting for acknowledgement and a message can be lost. At 1 the receiver returns PUBACK. An unfinished exchange can resume when the original session is restored after a disconnect, so the receiver must tolerate duplicates. At 2 the parties take extra steps and keep state so that one protocol exchange delivers its message exactly once. The three names are at most once, at least once and exactly once.

Ask the cabinet for its successful acknowledgement. The broker received that first leg. The ticket writer might still be busy. A publisher can even succeed without a matching subscriber. For proof of an entry, look in the ledger.

## Two publications delivered once each

In the first test the sender takes a pending request and publishes it successfully. It exits before crossing it off its own list. On restart it finds the request and initiates another publication. Give both publications QoS 2. The protocol delivers the first faithfully, then does the same for the second. We still have two slips.

In the second test the ticket writer creates a ticket and exits before sending a separate application receipt. The upstream program submits the request again. Even a perfect network leaves a risk of duplicate tickets. Both tests need an identifier that survives a retry.

Combine three fields for this exercise, cabinet, boot number and event sequence within that boot. The producer saves the ID and content before sending and reuses them on retries. An old pending event keeps its original boot number even across a restart. Only new events take the new number. MQTT packet identifiers can be reused after an exchange ends, making them a poor long-term ticket number.

Suppose instead we treated anything arriving within two seconds as a duplicate. Two probes requesting attention together would lose a ticket. A repeat delayed by fifteen minutes would get one. Timing is a useful clue, but it makes a poor substitute for an identity assigned at the source.

## Read the ledger aloud

Process these five slips in order. Read the last column too. All five come from cabinet A.

|Arrival|Boot|Sequence|Probe to check|
|---|---|---|---|
|1|7|18|Inlet|
|2|7|18|Inlet|
|3|7|19|Inlet|
|4|8|18|Inlet|
|5|7|18|Outlet|

Enter `A/7/18` for the first slip, using cabinet, boot and sequence in that order. The 1 in the left column records arrival order and stays out of the ID. Create a ticket. The second has identical identity and content. Record a repeat arrival and return the existing ticket number. The third has the same words but a new sequence. The fourth changes the boot number. Each gets a ticket. The fifth is awkward. One identity now has two meanings. Keep both payloads for review and leave the old ticket alone. Three tickets, one repeat and one conflict account for five arrivals.

Two writers can both check the ledger before either inserts a row. Give the database a unique constraint over those three fields and commit the identity and ticket together. On a duplicate, read the stored content for comparison. We’re only creating tickets in this database. Sending a text message outside it would also require tracking the outgoing job and the identifier accepted by that service.

## Sources

- [EMQX · Understand QoS](https://docs.emqx.com/en/emqx/latest/get-started/qos.html)
- [OASIS · MQTT 5.0 sections 2.2, 4.3 and 4.4](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)

## Reflections

It’s slip three that stays with me. Two identical reminders invite a quick flick of the wrist towards the discard pile. A probe worth checking last time may still deserve a visit today. Discarding a repeated letter feels efficient. Discard a second intention and the ledger won’t even show what went missing.

## A question to consider

The ledger keeps event identities for one day. The simulator can retry a pending request three days later. Deliver slip two after two days. What should each party keep to explain why another ticket was opened?
