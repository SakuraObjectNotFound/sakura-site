---
category: "technology"
weight: 95
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc8288.html"
sourceDate: "2026-12-22"
title: "一个链接指向哪里，下一页又从哪里来"
description: "把相对路径、中文地址、首选版本和订阅翻页放进一次链接检查。"
byline: "objectnotfound"
signal: "RFC 8288 · RFC 6570 · RFC 3986 · RFC 3987 · RFC 6596 · RFC 5005 · RFC 8284"
sourceLabel: "对照文档 · RFC 8288"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "第一页读完，队首添了一篇，第二页把刚读过的末篇又送到面前。我随手按编号去个重，页面顿时清爽了。可要问中间有没有漏掉一篇，我就答不出来了。真要漏了，恰好少的那一行可不会站出来喊我。"
question: "读者正翻到第三页，这时又发布十篇新稿。你会固定他开始时的列表，还是让新稿立刻挤进来？怎样让他找回原先读到的位置？"
---

给一篇中文文章保留目录页、正文页和订阅入口。在正文和目录中放入同样的相对链接，分别解析成绝对地址。再从订阅第一页追到末页，记录稳定标识，检查重复和遗漏。链接旁的关系名决定客户端应该做什么，地址本身只回答去哪里。

<span id="case-095-rfc-8288"></span>

## RFC 8288 · 链接的关系名告诉调用方什么

收到 `Link: <?cursor=k7>; rel="next"`，先找关系名，再解析目标。当前页若是 `https://example.org/books?page=1`，相对引用会保留路径，换掉整段查询串。

把同样的链接放到 `/authors?page=1` 的响应里，它现在指向作者列表的下一页。可见同一段 Link 文本离开上下文，连要翻哪一份列表都定不下来。记录翻页故障时，我会把响应对应的请求地址也收进来。

[RFC 8288 第 2 节](https://www.rfc-editor.org/rfc/rfc8288.html#section-2)

<span id="case-096-rfc-6570"></span>

## RFC 6570 · 让 URI 模板处理路径和查询变量

假设书库把 `A/B` 当作整本书的编号。模板 `/books/{id}` 会展开为 `/books/A%2FB`。换成 `/books/{+id}`，结果是 `/books/A/B`，斜线成了路径分隔符。

再试一次字符串 `A%2FB`。这次输入里有五个字符，简单展开得到 `A%252FB`。若测试只比对最终显示的书名，很容易漏掉调用方已经提前编码过一次。把传给模板的原始值与展开后的 URI 一起保存。

[RFC 6570 第 3 节](https://www.rfc-editor.org/rfc/rfc6570.html#section-3)

<span id="case-097-rfc-3986"></span>

## RFC 3986 · 相对地址以哪个目录为起点

基准最后一个路径段以及末尾是否有斜线都会影响结果。让同一图片文件名分别相对于两个只差末尾斜线的基准展开，对照浏览器最终请求的路径。

以 `https://example.org/books/intro` 为基准，`cover.png` 会解析到 `/books/cover.png`。若基准是 `https://example.org/books/intro/`，结果就成了 `/books/intro/cover.png`。

基址分别以 /book 和 /book/ 结尾，同样引用 page，结果会落到 /page 和 /book/page。

[RFC 3986 第 5.2 节](https://www.rfc-editor.org/rfc/rfc3986.html#section-5.2)

<span id="case-098-rfc-3987"></span>

## RFC 3987 · 网页上的中文地址如何对应 URI

交给使用 URI 的系统时，要按组成部分做映射。对照含中文标题的可读路径与其 UTF-8 百分号编码形式，检查整个流程是否只做了一次转换。

“山”对应三个 UTF-8 字节，在编码路径中为 %E5%B1%B1。若把已有百分号全部再转成 %25，接收方看到的就会是另一串内容。

“山”的三个字节转成 %E5%B1%B1 后占九个 ASCII 字符。给日志预留列宽时，先确定保存的是哪一种写法。

[RFC 3987 第 3.1 节](https://www.rfc-editor.org/rfc/rfc3987.html#section-3.1)

<span id="case-119-rfc-6596"></span>

## RFC 6596 · 重复地址如何声明一份首选版本

拿文章打印页与普通阅读页比较，写清规范链接具体宣告了什么。若页面包含实质不同的材料，则要重新判断内容关系。

去掉导航的打印版可以合理指向对应文章。列了五十篇的索引却不会因第一篇排在页首而成为它的重复页。声明关系前先比较实际内容。

把下一页正文单独列出来检查。若它有前一页没有的段落，两页共用同一个标题也不足以认定内容等价。

[RFC 6596 第 3 节](https://www.rfc-editor.org/rfc/rfc6596.html#section-3)

<span id="case-120-rfc-5005"></span>

## RFC 5005 · 订阅器如何读完会翻页的动态列表

客户端沿链接读旧条目时，当前列表仍可能变化。给每项保留稳定标识，在抓取第一页和下一页之间插入一篇新稿，检查读者是否漏读或重复显示。

读完第一页后在队首插入 X，再读第二页。保留真正看见的稳定标识并与预期集合对照，这可以检出按偏移翻页时产生的遗漏或重复。

在翻页途中插入新条目，用稳定 ID 可以识别重复项。要发现漏项，还得把结果与同一时刻的完整清单对照。

[RFC 5005 第 3 节](https://www.rfc-editor.org/rfc/rfc5005.html#section-3)

<span id="case-118-rfc-8284"></span>

## RFC 8284 · LDAP 通讯录里，聊天客户端该读哪个地址

LDAP 目录中的显示名、邮件地址和 XMPP 地址可能很像。RFC 8284 为其中的即时通信地址定义了 jid 属性。

为虚构成员设置 mail.example 的邮箱和 im.example 的聊天标识。若客户端悄悄取邮箱作后备，界面显示再像一个合理地址，选到的仍是另一个命名域。

在 LDAP 目录中给联系人同时填入 mail 和 jid。再移除 jid，确认聊天按钮能正确提示“未提供聊天地址”。

[RFC 8284 第 3 节](https://www.rfc-editor.org/rfc/rfc8284.html#section-3)
