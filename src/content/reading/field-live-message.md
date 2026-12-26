---
category: "technology"
weight: 79
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc9293.html"
sourceDate: "2026-12-22"
titleZh: "聊天消息为什么会分几次到达"
descriptionZh: "从传输边界读到 WebSocket 分帧、压缩与实时通信中继。"
bylineZh: "objectnotfound"
signalZh: "RFC 9293 · RFC 768 · RFC 6455 · RFC 7692 · RFC 8441 · RFC 9220 · RFC 8656"
sourceLabelZh: "对照文档 · RFC 9293"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "“下”刚到，后头插了个 Ping，“雨了”还在路上。看日志的我知道连接挺好，盯着聊天框的我却会怀疑对方那一个“下”是让我下楼，还是叫我下线。早显示一秒的好处，得看这一秒里人家会不会已经穿上鞋。"
questionZh: "假如客户端已经把“下”这个分片显示出来，末帧到达前连接断了。这一行要撤掉，还是留着并标明未收全？"
titleEn: "Why a chat message can arrive in pieces"
descriptionEn: "Distinguish transport boundaries, WebSocket fragmentation, compression and real-time relays."
bylineEn: "objectnotfound"
signalEn: "RFC 9293 · RFC 768 · RFC 6455 · RFC 7692 · RFC 8441 · RFC 9220 · RFC 8656"
sourceLabelEn: "Reference · RFC 9293"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "“It’s” arrives, a Ping slips in and “ raining” is still on the way. Looking at the trace I’m happy the connection is alive. Looking at the chat I’m left wondering, “It’s what? Time to go? Cancelled?” A second saved matters rather differently when somebody is already reaching for their coat."
questionEn: "Suppose the client has already shown the fragment “It’s” when the connection drops before the final frame arrives. Would you remove it or keep it on screen with a clear warning that the message is incomplete?"
---

Send two messages and let the receiver read two bytes at a time. Log reads, complete-message callbacks and displayed text. Include a four-byte character in the first message. Rendering it needs all its bytes, while the message boundary comes from a higher layer. Track a separate real-time audio path independently.

<span id="case-083-rfc-9293"></span>

## RFC 9293 · Transmission Control Protocol (TCP)

Two writes by the sender can reach the receiver in one read or several reads. Feed a line-oriented parser the same bytes in several arrangements and compare its output, including a split in the middle of a multibyte character.

For the UTF-8 string 山 followed by a newline, hand the decoder one byte in the first call and the remaining bytes in the next. The completed line should still contain one 山 and no replacement character.

Two writes of ABC and DEF can arrive as reads of AB and CDEF. The application needs its own record boundary.

[RFC 9293 §3.7](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.7)

<span id="case-084-rfc-768"></span>

## RFC 768 · User Datagram Protocol

Consider a temperature sensor sending numbered samples. Simulate a gap and a duplicate in saved sample data, and decide how the chart should present each condition.

A stored sequence of sample numbers 7, 9, 9 contains a gap after 7 and a repeat of 9. The display can mark sample 8 missing and retain only one value for 9 if that matches the device's sample-ID contract.

If 8 arrives after 7, 9, 9, a gap has become reordering. State how long the receiver waits before declaring loss.

[RFC 768 · Protocol description](https://www.rfc-editor.org/rfc/rfc768.html)

<span id="case-081-rfc-6455"></span>

## RFC 6455 · The WebSocket Protocol

### How many lines belong in the chat?

Send a text frame containing “It’s” with FIN set to 0. Follow it with a complete Ping and a continuation frame containing “ raining” with FIN set to 1. Three frames have arrived. The transcript should gain one line, “It’s raining”.

Delay the last frame by one second. If a stranded “It’s” appears immediately, check whether the library delivers fragments or complete messages to your code. The peer can answer the Ping with a Pong during that second.

[RFC 6455 §5.4](https://www.rfc-editor.org/rfc/rfc6455.html#section-5.4)

<span id="case-082-rfc-7692"></span>

## RFC 7692 · Compression Extensions for WebSocket

Repeated similar messages may compress differently when previous compression history is retained. Compare bandwidth and memory across many concurrent connections using representative messages.

Try both repeated chat prefixes and typical unrelated short replies. Record transmitted bytes per conversation and resident memory per connection. An improvement on repeated prefixes alone cannot describe the cost of thousands of idle sessions.

Open two fresh connections with the same compression settings. Send A then B on one and C then B on the other. Compare the compressed lengths of B. With context takeover, the previous message can affect the size of B.

[RFC 7692 §7](https://www.rfc-editor.org/rfc/rfc7692.html#section-7)

<span id="case-080-rfc-8441"></span>

## RFC 8441 · Bootstrapping WebSockets with HTTP/2

### Close the chat halfway through a download

On one HTTP/2 connection, let stream 3 download a large file while stream 5 opens a chat using extended CONNECT. Record both stream identifiers. Close the chat halfway through the download.

Look for the WebSocket closing handshake and the end of stream 5. Did data continue on stream 3? If the download stalled, check whether the connection closed and whether the downloader quietly resumed on a fresh connection. The final file size alone cannot distinguish an uninterrupted transfer from a successful retry.

[RFC 8441 §5](https://www.rfc-editor.org/rfc/rfc8441.html#section-5)

<span id="case-079-rfc-9220"></span>

## RFC 9220 · Bootstrapping WebSockets with HTTP/3

### A page loaded over HTTP/3. What else do we need?

A successful page download tells us how the browser fetched the page. To open a chat on that connection, check the server’s SETTINGS for `SETTINGS_ENABLE_CONNECT_PROTOCOL`. Without a value of 1 the client cannot assume support for extended CONNECT.

Next locate the request stream with `:protocol = websocket`. If the server advertised support but returned 403 on that stream, investigate the route and access rules. A refusal for one room gives little reason to change the transport for the whole site.

[RFC 9220 §3](https://www.rfc-editor.org/rfc/rfc9220.html#section-3)

<span id="case-094-rfc-8656"></span>

## RFC 8656 · Traversal Using Relays around NAT (TURN): Relay Extensions to Session Traversal Utilities for NAT (STUN)

In a call diagnostic, distinguish allocation lifetime, permissions and actual media flow. A valid allocation establishes one piece of the path; media measurements show whether the call is usable.

If the relay receives data from the caller but records no traffic in the return direction, a successful allocation alone cannot explain the silence. Retain allocation expiry, permission state and directional counters for the same interval.

Record the allocation and peer permission lifetimes at the same instant. The permission may need refreshing while the allocation is still valid.

[RFC 8656 §6](https://www.rfc-editor.org/rfc/rfc8656.html#section-6)
