---
category: "technology"
weight: 71
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc9110.html"
sourceDate: "2026-12-22"
titleZh: "一次网页刷新经过三代 HTTP，哪些证据还能对上"
descriptionZh: "切一次网，三项资源，四行记录。把业务操作、请求和传输分开数，再比较 HTTP 各代能提供的证据。"
bylineZh: "objectnotfound"
signalZh: "RFC 9110 · RFC 9112 · RFC 9113 · RFC 9218 · RFC 9114 · RFC 9000 · RFC 9002"
sourceLabelZh: "对照文档 · RFC 9110"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "手指只按过一回刷新，日志里却换了地址，同一张图还出现了两回。我差一点就去问人家是不是又按了一下。好在没问。换我拿着手机从屋里走到楼下，手机悄悄换了网，我上哪儿给自己的大拇指开证明去？"
questionZh: "同一提交编号，服务器收到两次请求，只开出一张发票。客服查到第一份成功回执已经发出，用户说屏幕一直在转。这两句话能同时是真的吗？再找一条什么记录，才知道用户那头看见了什么？"
titleEn: "Tracing a page refresh across three HTTP versions"
descriptionEn: "One refresh, three resources and four log lines. Follow the same page across a network switch and compare the evidence available in HTTP/1.1, HTTP/2 and HTTP/3."
bylineEn: "objectnotfound"
signalEn: "RFC 9110 · RFC 9112 · RFC 9113 · RFC 9218 · RFC 9114 · RFC 9000 · RFC 9002"
sourceLabelEn: "Reference · RFC 9110"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "One tap on Refresh, a change of address in the log and two entries for the same image. I nearly asked the reader if they’d tapped twice. Lucky I didn’t. When my phone switches networks on the way downstairs, where am I supposed to get an alibi for my thumb?"
questionEn: "Two requests carry the same submission ID. One invoice is issued. Support sees that the server sent the first success response. The customer saw a spinner the whole time. Could both accounts be true? What record could tell you what actually appeared on the screen?"
---
One tap on Refresh, three things to load, four lines in the log. Find the letter that occurs twice and draw a line between its two entries.

In this simulation, browser and server exchange page content using version 3 of HTTP. H is the HTML file holding the words, S is the stylesheet that lays them out and P is a large picture. The text needs both H and S. Start the clock at the tap.

| ms | Resource | Observation |
| --- | --- | --- |
| 40 | H | HTML complete |
| 65 | P | Picture starts arriving over Wi-Fi |
| 95 | S | Style sheet complete |
| 380 | P | Picture finishes after a switch to mobile data |

P has a start and a finish. There are three resources. The text has everything it needs at 95 ms. Actual paint time takes a browser trace. To tell whether the browser requested P again you still need the request log.

## Identify the requests behind the refresh

<span id="case-071-rfc-9110"></span>

### RFC 9110 · HTTP Semantics

HTTP distinguishes a method's intended effect from whether the response happened to reach the client. Consider a PUT replacing one named document and a POST that creates a new one; write down what a repeat means to each resource.

If the server has already stored invoice 42, repeating a request to replace its contents with the same representation has a different intended effect from asking the collection to create another invoice. A log line for each attempt is compatible with either behaviour.

A PUT might create a resource with 201 and return 204 on replay. Compare the intended effect of one request with that of repeating it. Counting resources alone can miss a repeated debit to the same account.

[RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)

<span id="case-073-rfc-9112"></span>

### RFC 9112 · HTTP/1.1

Compare a fixed-length response with a chunked response in a saved trace. Chunk sizes describe wire framing; the application may simply see a continuous sequence of body bytes.

If a parser consumes newline-delimited data, arrange for one line to cross a chunk boundary. After transfer decoding it should produce exactly the same records as a response carrying the identical bytes with a fixed length.

A chunk can stop two bytes into a Chinese character. Reassemble the payload stream and keep decoder state across boundaries.

[RFC 9112 §6.3](https://www.rfc-editor.org/rfc/rfc9112.html#section-6.3)

## Time the style sheet separately over HTTP/2

<span id="case-074-rfc-9113"></span>

### RFC 9113 · HTTP/2

A large download and a small response can be interleaved at the frame level, while loss in the underlying ordered transport can still delay delivery. Inspect both stream identifiers and connection-level timing when reading a trace.

Plot the last frame delivered to each of two stream IDs before a common gap. Then overlay the TCP timeline. A connection-wide delay has a different pattern from a server simply taking longer to produce one response.

Exhaust one stream’s window while monitoring connection credit. Other streams can still send data if the connection has room.

[RFC 9113 §5](https://www.rfc-editor.org/rfc/rfc9113.html#section-5)

<span id="case-078-rfc-9218"></span>

### RFC 9218 · Extensible Prioritization Scheme for HTTP

Go back to S and P. If S is late, the text has to wait. Put P far enough down that you need to scroll to see it. Which one gets your vote for an early start?

Give S a more urgent priority and load the page again. In the original trace S finished at 95 ms, 55 ms after H. Did S finish earlier this time? Did the words appear earlier too? The server decides how to act on the hint.

Urgency 0 outranks urgency 7. Sorting these numbers in descending order starts with the least urgent item.

[RFC 9218 §4](https://www.rfc-editor.org/rfc/rfc9218.html#section-4)

## Trace the HTTP/3 picture across the network change

<span id="case-075-rfc-9114"></span>

### RFC 9114 · HTTP/3

A request and its response normally occupy one bidirectional stream, with separate control and compression streams serving the connection. Compare a delayed request stream with a delayed dependency shared by multiple requests.

Two thumbnails on different request streams can make independent progress over QUIC. If decoding their headers requires the same outstanding compression instruction, look at that dependency as well as the payload packets.

The images have separate streams but share a congestion window. Retransmission on one can still reduce the bandwidth left for the other.

[RFC 9114 §6](https://www.rfc-editor.org/rfc/rfc9114.html#section-6)

<span id="case-076-rfc-9000"></span>

### RFC 9000 · QUIC: A UDP-Based Multiplexed and Secure Transport

A QUIC endpoint can use a connection ID to associate packets on a new path with an existing connection. A client moving between Wi-Fi and mobile data still needs path validation and a usable new route for migration to succeed.

In a mobility trace keep the path change, validation result and stream completion times. Connection IDs can themselves change, so use the endpoint's connection context as well when correlating events.

A call moves from home Wi-Fi to mobile service. Counting calls by address and port pairs can turn that one conversation into two.

[RFC 9000 §9](https://www.rfc-editor.org/rfc/rfc9000.html#section-9)

<span id="case-077-rfc-9002"></span>

### RFC 9002 · QUIC Loss Detection and Congestion Control

Look at the latest and smoothed round-trip estimates beside the timing of probes. Silence alone does not tell a sender precisely which packet disappeared.

A probe followed by fresh acknowledgements may re-establish progress after a quiet interval. Mark the probe and the acknowledged packet ranges separately so your graph does not equate “timer expired” with a final count of lost packets.

An acknowledgement arrives after a probe has gone out. Give the original and probe distinct packet numbers and check which range was acknowledged.

[RFC 9002 §6](https://www.rfc-editor.org/rfc/rfc9002.html#section-6)

If the path also changed address family, go back to the DNS replies. [Following an intermittent domain failure from DNS to IPv6](/reading/field-dns-cutover/)
