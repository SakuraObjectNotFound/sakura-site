---
category: "technology"
weight: 72
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc9111.html"
sourceDate: "2026-12-22"
titleZh: "文章更新了，读者为什么还看到旧稿"
descriptionZh: "编辑已看见勘误，读者还拿着旧日期。对照语言、Age 和验证标记，在刷新前找出值得保留的两份证据。"
bylineZh: "objectnotfound"
signalZh: "RFC 9111 · RFC 5861 · RFC 6265 · RFC 9309 · RFC 9116 · RFC 6585 · RFC 8470"
sourceLabelZh: "对照文档 · RFC 9111"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "我要是先回一句“刷新一下试试”，读者还真可能回我一句“好了”。接下来谁能告诉我，刚才那个 12 日是从哪儿来的？两份稿子好不容易同时摆在面前，我得先把那两个版本号抄下来。"
questionZh: "源站这会儿报 503，缓存规则仍允许送出旧稿。读者正准备照着页面订车票。日期那一栏该写什么，才能让他知道哪件事还得等确认？"
titleEn: "Why a reader still sees yesterday’s article"
descriptionEn: "An editor sees a corrected deadline while readers still get an older date. Compare language, age and validators before refreshing either copy."
bylineEn: "objectnotfound"
signalEn: "RFC 9111 · RFC 5861 · RFC 6265 · RFC 9309 · RFC 9116 · RFC 6585 · RFC 8470"
sourceLabelEn: "Reference · RFC 9111"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "If I ask for a refresh, the reader might well say “Fixed!” Then who can tell me where that 12th came from? For once I have both copies in front of me. I’d write down the two tags first."
questionEn: "The origin returns 503 and the cache rules still allow the older copy. A reader is about to buy a train ticket. What would you show in the deadline field so they know what still needs confirming?"
---
An event deadline moves from the 12th to the 10th. The editor sees the 10th and a reader still has the 12th. Before asking for a refresh, ask the reader for the displayed date. The person investigating can save the relevant response fields and leave identity details out.

These simulated responses came from the same path at the same time. An ETag identifies a version for validation. Age is the cache’s estimate of the response age in seconds.

| Access | Language | ETag | Age | Deadline |
| --- | --- | --- | --- | --- |
| Editor preview | zh | `"v8"` | Absent | 10th |
| Anonymous | zh | `"v7"` | 75 | 12th |

The language matches and the tags differ. Replay the anonymous request and inspect cache directives, validation and origin status. A preview may bypass shared caching. An editor’s screenshot alone tells us little about when readers can get the revision.

## How a 75-second-old copy can reach the reader

<span id="case-072-rfc-9111"></span>

### RFC 9111 · HTTP Caching

A language-negotiated page also needs the right Vary information. Request two languages through the same cache and compare the actual entity and response headers on the second visit.

For a response that varies on Accept-Language, send zh and then en through the same intermediary. Verify the language in the body as well as the Vary field. A second successful 200 alone cannot tell you which representation was reused.

Request French, then English, then French again. The third read tells you whether the second write displaced the first language.

[RFC 9111 §4.1](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.1)

<span id="case-112-rfc-6265"></span>

### RFC 6265 · HTTP State Management Mechanism

Compare a cookie scoped to a path with one scoped more broadly, inspecting which requests include each. This historical specification supplies the underlying domain and path model.

Compare requests for /forum/thread and /reading/book after storing a cookie scoped to /forum. Also check the Domain, Secure and expiration conditions in the actual session; path alone does not explain every missing cookie.

A cookie path of /forum matches /forum/topics. Sharing the same initial letters does not bring /forums into scope.

[RFC 6265 §5.1.4](https://www.rfc-editor.org/rfc/rfc6265.html#section-5.1.4)

<span id="case-113-rfc-5861"></span>

### RFC 5861 · HTTP Cache-Control Extensions for Stale Content

Give a news response `max-age=60, stale-while-revalidate=30, stale-if-error=300`. All three values are seconds. Both grace periods start at expiry.

At age 75 seconds a cache may serve the old copy while checking for an update in the background. Suppose no check succeeds. By age 120 the background grace period has ended, but a 503 from the origin can still allow reuse under the error allowance.

At age 361 both allowances have expired. Record any successful revalidation separately. It changes the basis for calculating the age of the copy you test next.

[RFC 5861 §3](https://www.rfc-editor.org/rfc/rfc5861.html#section-3)

## Decide when to retry after an origin response

<span id="case-115-rfc-6585"></span>

### RFC 6585 · Additional HTTP Status Codes

A response to throttling can include Retry-After. Give a client a synthetic 429 response and check both the retry schedule and the message the user sees.

If a fixture specifies Retry-After: 60, observe the client's behaviour over a controlled clock interval. Ensure that the countdown offered to a reader corresponds to the retry policy and any longer local backoff.

Two tabs are each told to wait 60 seconds. If they share a quota, watch their combined request rate when they resume.

[RFC 6585 §4](https://www.rfc-editor.org/rfc/rfc6585.html#section-4)

<span id="case-116-rfc-8470"></span>

### RFC 8470 · Using Early Data in HTTP

When a client sends a request in TLS early data and receives `425 Too Early`, it must retry without early data. Check both the retry mode and the number of operations recorded by the application.

Give the test client two recorded responses, a 425 followed by success on a normal handshake. Have it report both attempts and exactly one successful application result. This shows the transport retry and keeps a single user confirmation.

After a 425, retry after the handshake without early data. Recording the handshake phase tells you more than counting retries.

[RFC 8470 §5.2](https://www.rfc-editor.org/rfc/rfc8470.html#section-5.2)

## After the incident, check crawler access and reporting contacts

<span id="case-111-rfc-9309"></span>

### RFC 9309 · Robots Exclusion Protocol

Evaluate two sample paths against one user-agent group, including a more specific rule for a subdirectory. A compliant crawler's decision and the server's access-control decision are separate events.

Suppose the site disallows /archive/ but allows /archive/public/. Test /archive/public/book next to /archive/private/book with the same user agent. The more specific matching path determines the relevant decision in the first case.

A public sitemap can list an address whose crawling is restricted by robots.txt. The address remains visible.

[RFC 9309 §2.2.2](https://www.rfc-editor.org/rfc/rfc9309.html#section-2.2.2)

<span id="case-114-rfc-9116"></span>

### RFC 9116 · A File Format to Aid in Security Vulnerability Disclosure

Read the site’s `security.txt` as someone trying to report a security issue. Check whether the listed contact is monitored and whether the expiry date gives the maintaining team enough time to refresh the information.

Use an address routed to a maintained team mailbox and check it after staffing changes. A scheduled review before the Expires date helps keep the public record aligned with the people actually handling reports.

Set a reminder a month before Expires. A document can go stale even when the mailbox is still staffed.

[RFC 9116 §2.5](https://www.rfc-editor.org/rfc/rfc9116.html#section-2.5)

For a reader who cannot open even the old page, start with name resolution. [Following an intermittent domain failure from DNS to IPv6](/reading/field-dns-cutover/)
