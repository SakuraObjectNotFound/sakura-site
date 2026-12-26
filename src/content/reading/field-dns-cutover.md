---
category: "technology"
weight: 85
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc1034.html"
sourceDate: "2026-12-22"
titleZh: "新域名有时打不开，怎样从 DNS 追到 IPv6"
descriptionZh: "同一时刻两部手机，一部查不到域名，另一部拿到了地址。沿着两份 DNS 回答找下一步，算出什么时候值得复查。"
bylineZh: "objectnotfound"
signalZh: "RFC 1034 · RFC 1035 · RFC 2308 · RFC 7766 · RFC 8484 · RFC 7858 · RFC 8305 · RFC 8200 · RFC 8201"
sourceLabelZh: "对照文档 · RFC 1034"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "十点零二分，权威服务器给了地址。我在群里敲了句“好了，大家再试试”。等一下，这个“大家”里也算上十点整查过的甲了吧？人家那边的旧答案还有三分钟才到期。删两个字倒快，等三分钟可真长。"
questionZh: "10:05，甲的浏览器重试。查地址用了 8 毫秒，拿到地址立即开始连接，到第 3008 毫秒才连上。群里有人说“DNS 又卡了三秒”。把这句话改到能跟记录对上，该怎么说？"
titleEn: "Following an intermittent domain failure from DNS to IPv6"
descriptionEn: "One phone loads the site while the other still gets a negative DNS answer. Use their DNS answers to choose between checking the cache, the resolver connection and the IPv6 path."
bylineEn: "objectnotfound"
signalEn: "RFC 1034 · RFC 1035 · RFC 2308 · RFC 7766 · RFC 8484 · RFC 7858 · RFC 8305 · RFC 8200 · RFC 8201"
sourceLabelEn: "Reference · RFC 1034"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "At 10:02 the authoritative server gives me an address. I type “All fixed. Try again, everyone.” Does “everyone” include the person who asked at ten sharp? Resolver A still has three minutes on the old answer. I can backspace through “everyone” a lot faster than that."
questionEn: "At 10:05 a browser using resolver A tries again. The lookup takes 8 ms. The connection attempt starts immediately and completes 3,008 ms after the retry began. Someone posts “DNS stalled for three seconds again.” How could you make that message match the timings?"
---
One phone opens the new site. The other keeps spinning. Someone wants to announce a recovery. Save both DNS replies before refreshing, especially the one that failed.

DNS looks up an address for a name. The authoritative server holds the record. Each phone asks a recursive resolver that can remember an earlier answer. In this example the phones use different resolvers.

| Time | Question sent to | Reply |
| --- | --- | --- |
| 10:00 | Resolver A | Name absent, cacheable for up to 300 seconds |
| 10:02 | Authority just updated | IPv4 address present |
| 10:02 | Resolver B | Address present, page opens |
| 10:02 | Resolver A | Still absent, 180 seconds left |

Two minutes have used up 120 of the 300 seconds. Report that the authority has the new record and phone B can load the site. Check A again at 10:05 using the same resolver and record what it actually says.

## Phone A has a definite negative answer. Check its lifetime

<span id="case-090-rfc-2308"></span>

### RFC 2308 · Negative Caching of DNS Queries (DNS NCACHE)

Phone A asked about a name and got a definite answer. The name did not exist. A resolver can remember that answer too. In this example the server responsible for the domain includes a record called SOA with information about the zone.

Suppose the zone sets a lifetime (TTL) of 900 seconds for its SOA record and a MINIMUM of 300 seconds. Before sending the negative reply, the server takes the smaller value. So the SOA that reached resolver A at 10:00 already had a TTL of 300 seconds. At 10:02, 120 seconds have elapsed, leaving 180. The resolver can discard the entry earlier. At 10:05 all we know is that a fresh lookup is due.

There’s another kind of negative answer. The name exists and has an A record for IPv4, but the request for an AAAA record turns up no IPv6 address. Check which kind of address was requested before starting a countdown.

[RFC 2308 §5](https://www.rfc-editor.org/rfc/rfc2308.html#section-5)

<span id="case-088-rfc-1034"></span>

### RFC 1034 · Domain names - concepts and facilities

A recursive resolver can follow referrals and cache answers obtained from authoritative servers. Sketch a lookup for a fictional subdomain and mark which server is responsible for the data at each delegation boundary.

In a made-up name like reader.example.org, the parent can identify the authoritative servers for the delegated zone, while the zone supplies the host data. Copying a record into a different provider's unused dashboard changes neither part of that live chain.

A second reader can get a cached answer from the recursive resolver. The authoritative server may see one query for two readers.

[RFC 1034 §4.2](https://www.rfc-editor.org/rfc/rfc1034.html#section-4.2)

<span id="case-089-rfc-1035"></span>

### RFC 1035 · Domain names - implementation and specification

Compare an address record with an alias record in a saved answer. The alias target is another name, and its address records have their own lifetimes.

Suppose notes has a CNAME with a five-minute TTL and its target has an address with a one-minute TTL. After two minutes a cache can still know the alias while needing a fresh address for its target.

A cached record arrives with a TTL of 300. After 80 seconds the usual countdown leaves about 220 seconds to pass downstream.

[RFC 1035 §3.2.1](https://www.rfc-editor.org/rfc/rfc1035.html#section-3.2.1)

## When no DNS answer arrives

<span id="case-092-rfc-8484"></span>

### RFC 8484 · DNS Queries over HTTPS (DoH)

A request can succeed at the HTTP layer while the DNS response reports that the name does not exist. Log the HTTP status and DNS response code separately so support staff can tell a transport failure from an answered question.

For example, HTTP 200 plus DNS NXDOMAIN means the exchange delivered an answer about a nonexistent name. An HTTP error with no DNS message supplies no such answer. Keeping separate fields avoids a misleading “name missing” report.

Elapsed HTTP time and DNS TTL may both be in seconds. One times a request. The other bounds reuse of a record.

[RFC 8484 §4](https://www.rfc-editor.org/rfc/rfc8484.html#section-4)

<span id="case-091-rfc-7766"></span>

### RFC 7766 · DNS Transport over TCP - Implementation Requirements

Connections can be reused for multiple queries. Compare first-query latency on a newly established connection with later queries on that same connection before estimating the transport cost.

Consider a batch of ten lookups on one connection. Allocate its establishment time once in the batch accounting and keep the response time of each lookup separately. The first response and the median answer two different questions.

Complete the second of two outstanding queries first. Match identifiers and questions to test for a hidden assumption about arrival order.

[RFC 7766 §6](https://www.rfc-editor.org/rfc/rfc7766.html#section-6)

<span id="case-093-rfc-7858"></span>

### RFC 7858 · Specification for DNS over Transport Layer Security (TLS)

Draw the client's link, the resolver and the resolver's outgoing queries separately. Encryption on the first link changes what an observer there can see; the resolver still has to process the name.

Label the TLS connection with the resolver name used in configuration. Then mark the trust boundary again if that resolver forwards the question to another service. These are separate relationships even when the user typed the name only once.

A first lookup pays for setup and a TLS handshake. Savings on the next query can come from reusing the connection.

[RFC 7858 §3](https://www.rfc-editor.org/rfc/rfc7858.html#section-3)

## Both phones have addresses. Which connection works?

<span id="case-087-rfc-8305"></span>

### RFC 8305 · Happy Eyeballs Version 2: Better Connectivity Using Concurrency

A client can reduce waiting when one family has a slow path while still allowing a preferred address a chance. Record resolution times and individual attempt timings alongside the winning address.

For one page load, save the time the first IPv6 address arrived, the first IPv4 address arrived, each connection began and the winner completed. That sequence distinguishes slow name resolution from a slow first connection attempt.

A second candidate starting 200 ms later and connecting in 50 ms still finishes 250 ms after the first attempt began.

[RFC 8305 §5](https://www.rfc-editor.org/rfc/rfc8305.html#section-5)

<span id="case-085-rfc-8200"></span>

### RFC 8200 · Internet Protocol, Version 6 (IPv6) Specification

The IPv6 base header’s Next Header field identifies what comes immediately after it. Start there when looking for the UDP ports.

Number the first byte of each complete packet zero. In packet A, Next Header is 17. The UDP header begins at offset 40. Packet B has an eight-byte Destination Options header first. Its Next Header field points to UDP, so the source port begins at offset 48.

Add one check to the parser test. At each step verify that the remaining bytes can hold the current header. A truncated sample should stop there. Missing bytes must never turn into a reading of port zero.

[RFC 8200 §4](https://www.rfc-editor.org/rfc/rfc8200.html#section-4)

<span id="case-086-rfc-8201"></span>

### RFC 8201 · Path MTU Discovery for IP version 6

A router unable to forward an oversized IPv6 packet can return a Packet Too Big message. Compare the route, packet sizes and feedback when investigating a transfer whose small requests succeed.

Record the exact byte count for each test. If a path change alters the failing threshold, preserving the time and direction of the test helps relate that threshold to the route actually used.

A path limit of 1,280 bytes leaves 1,232 after the basic IPv6 and UDP headers. Recalculate if extension headers are present.

[RFC 8201 §3](https://www.rfc-editor.org/rfc/rfc8201.html#section-3)

If the two phones now show different revisions, keep both responses and follow the next case. [Why a reader still sees yesterday’s article](/reading/field-publishing-cache/)
