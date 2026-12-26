---
category: "technology"
weight: 95
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc8288.html"
sourceDate: "2026-12-22"
title: "一个链接指向哪里，下一页又从哪里来"
description: "算出同一条相对链接的两个去处，再翻两页会更新的订阅，找出一次重复和一次漏读。"
byline: "objectnotfound"
signal: "RFC 8288 · RFC 6570 · RFC 3986 · RFC 3987 · RFC 6596 · RFC 5005 · RFC 8284"
sourceLabel: "对照文档 · RFC 8288"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "好心给朋友指个路，“第三页，头一篇就是。”等他回一句“你怎么改看这个了”，我才发觉咱俩说的都是第三页，看的却是两篇文章。赶紧翻回去找。怪了，刚才还在那儿呢。"
question: "按发布时间从新到旧排，同一秒发的文章再按编号从大到小排。朋友说记下时间就能接着读。偏巧这一秒发了三篇，我才读到第二篇。书签上再添点什么，才能把他领到第三篇？"
---
读者点了两次“下一页”。头一回跳到了上一级目录，第二回地址没错，上一页末尾的文章又读了一遍。拿两个地址和五个编号，就能分清两件事。

先假定文档没有另外指定基准地址。正文把目标写作 `next`，浏览器会把它接在哪一段路径后面？

| 当前地址 | 链接解析出的路径 |
| --- | --- |
| `https://example.org/books/` | `/books/next` |
| `https://example.org/books` | `/next` |

末尾有没有斜线，决定了 `books` 是留在目录里，还是被 `next` 替掉。记下解析完的地址，再去比两页的内容。

## 先把地址算给浏览器看

<span id="case-097-rfc-3986"></span>

### RFC 3986 · 相对地址以哪个目录为起点

基准最后一个路径段以及末尾是否有斜线都会影响结果。让同一图片文件名分别相对于两个只差末尾斜线的基准展开，对照浏览器最终请求的路径。

以 `https://example.org/books/intro` 为基准，`cover.png` 会解析到 `/books/cover.png`。若基准是 `https://example.org/books/intro/`，结果就成了 `/books/intro/cover.png`。

基址分别以 /book 和 /book/ 结尾，同样引用 page，结果会落到 /page 和 /book/page。

[RFC 3986 第 5.2 节](https://www.rfc-editor.org/rfc/rfc3986.html#section-5.2)

<span id="case-095-rfc-8288"></span>

### RFC 8288 · 链接的关系名告诉调用方什么

收到 `Link: <?cursor=k7>; rel="next"`，先找关系名，再解析目标。当前页若是 `https://example.org/books?page=1`，相对引用会保留路径，换掉整段查询串。

把同样的链接放到 `/authors?page=1` 的响应里，它现在指向作者列表的下一页。可见同一段 Link 文本离开上下文，连要翻哪一份列表都定不下来。记录翻页故障时，我会把响应对应的请求地址也收进来。

[RFC 8288 第 2 节](https://www.rfc-editor.org/rfc/rfc8288.html#section-2)

<span id="case-096-rfc-6570"></span>

### RFC 6570 · 让 URI 模板处理路径和查询变量

假设书库把 `A/B` 当作整本书的编号。模板 `/books/{id}` 会展开为 `/books/A%2FB`。换成 `/books/{+id}`，结果是 `/books/A/B`，斜线成了路径分隔符。

再试一次字符串 `A%2FB`。这次输入里有五个字符，简单展开得到 `A%252FB`。若测试只比对最终显示的书名，很容易漏掉调用方已经提前编码过一次。把传给模板的原始值与展开后的 URI 一起保存。

[RFC 6570 第 3 节](https://www.rfc-editor.org/rfc/rfc6570.html#section-3)

<span id="case-098-rfc-3987"></span>

### RFC 3987 · 网页上的中文地址如何对应 URI

交给使用 URI 的系统时，要按组成部分做映射。对照含中文标题的可读路径与其 UTF-8 百分号编码形式，检查整个流程是否只做了一次转换。

“山”对应三个 UTF-8 字节，在编码路径中为 %E5%B1%B1。若把已有百分号全部再转成 %25，接收方看到的就会是另一串内容。

“山”的三个字节转成 %E5%B1%B1 后占九个 ASCII 字符。给日志预留列宽时，先确定保存的是哪一种写法。

[RFC 3987 第 3.1 节](https://www.rfc-editor.org/rfc/rfc3987.html#section-3.1)

## 地址没错，第二页怎么又读到了 B？

原列表按新到旧排成 `A B C D E`，每页两篇。读完 A、B，下一次跳过前两篇。若队首刚插入 X，第二页拿到 B、C。若从原列表重来，这回删掉 A，第二页就会拿到 D、E，C 被跨过去了。去重能处理第一种情况，第二种需要另外核对完整性。

<span id="case-120-rfc-5005"></span>

### RFC 5005 · 订阅器如何读完会翻页的动态列表

客户端沿链接读旧条目时，当前列表仍可能变化。给每项保留稳定标识，在抓取第一页和下一页之间插入一篇新稿，检查读者是否漏读或重复显示。

读完第一页后在队首插入 X，再读第二页。保留真正看见的稳定标识并与预期集合对照，这可以检出按偏移翻页时产生的遗漏或重复。

在翻页途中插入新条目，用稳定 ID 可以识别重复项。要发现漏项，还得把结果与同一时刻的完整清单对照。

[RFC 5005 第 3 节](https://www.rfc-editor.org/rfc/rfc5005.html#section-3)

<span id="case-119-rfc-6596"></span>

### RFC 6596 · 重复地址如何声明一份首选版本

拿文章打印页与普通阅读页比较，写清规范链接具体宣告了什么。若页面包含实质不同的材料，则要重新判断内容关系。

去掉导航的打印版可以合理指向对应文章。列了五十篇的索引却不会因第一篇排在页首而成为它的重复页。声明关系前先比较实际内容。

把下一页正文单独列出来检查。若它有前一页没有的段落，两页共用同一个标题也不足以认定内容等价。

[RFC 6596 第 3 节](https://www.rfc-editor.org/rfc/rfc6596.html#section-3)

## 同样的判断放进通讯录

<span id="case-118-rfc-8284"></span>

### RFC 8284 · LDAP 通讯录里，聊天客户端该读哪个地址

LDAP 目录中的显示名、邮件地址和 XMPP 地址可能很像。RFC 8284 为其中的即时通信地址定义了 jid 属性。

为虚构成员设置 mail.example 的邮箱和 im.example 的聊天标识。若客户端悄悄取邮箱作后备，界面显示再像一个合理地址，选到的仍是另一个命名域。

在 LDAP 目录中给联系人同时填入 mail 和 jid。再移除 jid，确认聊天按钮能正确提示“未提供聊天地址”。

[RFC 8284 第 3 节](https://www.rfc-editor.org/rfc/rfc8284.html#section-3)

如果订阅列表本身就比编辑看到的旧，接着查两份响应。 [文章更新了，读者为什么还看到旧稿](/zh/reading/field-publishing-cache/)
