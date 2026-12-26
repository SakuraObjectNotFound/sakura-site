---
category: "technology"
weight: 72
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc9111.html"
sourceDate: "2026-12-22"
title: "文章更新了，读者为什么还看到旧稿"
description: "从缓存变体和登录状态追到抓取规则、异常响应与重试时间。"
byline: "objectnotfound"
signal: "RFC 9111 · RFC 5861 · RFC 6265 · RFC 9309 · RFC 9116 · RFC 6585 · RFC 8470"
sourceLabel: "对照文档 · RFC 9111"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "编辑说错字改好了，读者说还在。我手都快按到刷新键上了，转念一想，两边也许都没看错。先借我看一眼各自的语言和缓存年龄吧。要是一刷新就好了，那两份难得对不上的稿子，我还得上哪儿再凑一对？"
question: "勘误改的是活动截止日期，源站眼下又报 503。旧稿还在允许复用的时间内，你愿意继续展示那个日期吗？"
---

上午发布勘误，登录后的编辑看到新版，匿名读者仍看到旧数字。准备同一路径的两份响应，记录时间、语言、缓存年龄、验证标记和状态码。先核对是否拿到了同一个变体，再查源站是不是短暂出错。遇到限流时保留提示的重试时间。

<span id="case-072-rfc-9111"></span>

## RFC 9111 · 缓存里的同一条地址为何有两个版本

按请求头协商语言的页面还需要正确的 Vary 信息。让两种语言经过同一缓存，第二次访问时一起检查正文语言和响应头。

若响应随 Accept-Language 变化，先后用 zh 和 en 经过同一中间缓存。既核对 Vary，也看正文的语言。第二次仍返回 200，不能说明取回的是哪一种表示。

若缓存先存入法文版，接着是英文版，再要求法文，第三次请求才能看出第二次写入是否挤掉了第一种语言。

[RFC 9111 第 4.1 节](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.1)

<span id="case-113-rfc-5861"></span>

## RFC 5861 · 缓存过期后仍然显示旧稿的两种情况

给新闻稿的响应设定 `max-age=60, stale-while-revalidate=30, stale-if-error=300`。三个数字都用秒，后两段都从过期那刻起算。

条目年龄达到 75 秒时，缓存可以先送旧稿，在后台尝试更新。若一直没有成功更新，到第 120 秒，后台更新的宽限期已经结束。此时若源站报 503，仍有可能依据错误宽限期使用旧稿。

让同一份旧稿再多留到第 361 秒。此时两项扩展给出的宽限都已结束。测试时把成功的再验证单独记下来，因为它会改变后面计算年龄的依据。

[RFC 5861 第 3 节](https://www.rfc-editor.org/rfc/rfc5861.html#section-3)

<span id="case-112-rfc-6265"></span>

## RFC 6265 · Cookie 会随哪一个请求送回服务器

准备路径范围一宽一窄的两份记录，查看哪些请求分别携带它们。这份早期规范适合用来读懂域和路径的基础模型。

保存路径为 /forum 的 Cookie 后，对照 /forum/thread 与 /reading/book 的请求。还要留意实际会话中的 Domain、Secure 和有效期，路径并不能解释所有未携带的情况。

路径 /forum 能匹配 /forum/topics，却不能只因开头几个字母相同就匹配 /forums。

[RFC 6265 第 5.1.4 节](https://www.rfc-editor.org/rfc/rfc6265.html#section-5.1.4)

<span id="case-111-rfc-9309"></span>

## RFC 9309 · robots.txt 为爬虫约定哪些路径

针对一个用户代理组检查两个样本路径，其中一个位于规则更具体的子目录。爬虫决定是否访问，以及服务器决定是否授予访问权，是两个环节。

假设站点要求跳过 /archive/，但允许 /archive/public/。用同一个用户代理对照 /archive/public/book 和 /archive/private/book；第一条由匹配得更具体的路径决定。

在公开站点地图里列出一个地址，同时在 robots.txt 里限制抓取。这两条信息可以同时成立，地址仍然可见。

[RFC 9309 第 2.2.2 节](https://www.rfc-editor.org/rfc/rfc9309.html#section-2.2.2)

<span id="case-114-rfc-9116"></span>

## RFC 9116 · 给安全报告留下可核对的联系方式

站在报告者一侧读一遍本单位公开的 `security.txt`，核对联系人是否仍有人值守，以及到期日前是否留出了更新窗口。

使用由实际值守团队接收的地址，人员变更后复核。把复查放在 Expires 日期之前，有助于公开记录一直对应真正处理报告的人。

用日历把 Expires 往前推一个月，给联系人设个提醒。邮箱仍有人值守，文件本身也可能过期。

[RFC 9116 第 2.5 节](https://www.rfc-editor.org/rfc/rfc9116.html#section-2.5)

<span id="case-115-rfc-6585"></span>

## RFC 6585 · 用户应该怎样理解 HTTP 429

限流响应可携带 Retry-After。给客户端一份模拟 429，分别检查它何时再试，以及用户会看到什么说明。

若样本给出 Retry-After: 60，用可控时钟观察客户端行为。让读者看到的倒计时与真正的重试策略相符，也要算上本地可能设置的更长退避。

两个页面都收到等待 60 秒的提示。若它们共用一份配额，各自恢复时要留意合计请求量。

[RFC 6585 第 4 节](https://www.rfc-editor.org/rfc/rfc6585.html#section-4)

<span id="case-116-rfc-8470"></span>

## RFC 8470 · 在 HTTP 中重试 Too Early 的请求

如果客户端用 TLS 早期数据发送请求，收到 `425 Too Early` 后就必须重试，且不能再次使用早期数据。测试时同时检查重试方式和业务层的操作次数。

给测试客户端准备两份响应，先 425，再在正常握手后成功。让它记录两次尝试和一次成功业务结果，读者便只会收到一份成功确认。

425 之后的重试应等握手完成，不能再次用早期数据发送。记录重试时所处的握手阶段，比只数重试次数更有用。

[RFC 8470 第 5.2 节](https://www.rfc-editor.org/rfc/rfc8470.html#section-5.2)
