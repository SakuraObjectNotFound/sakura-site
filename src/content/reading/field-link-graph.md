---
category: "technology"
weight: 95
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc8288.html"
sourceDate: "2026-12-22"
titleZh: "一个链接指向哪里，下一页又从哪里来"
descriptionZh: "把相对路径、中文地址、首选版本和订阅翻页放进一次链接检查。"
bylineZh: "objectnotfound"
signalZh: "RFC 8288 · RFC 6570 · RFC 3986 · RFC 3987 · RFC 6596 · RFC 5005 · RFC 8284"
sourceLabelZh: "对照文档 · RFC 8288"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "第一页读完，队首添了一篇，第二页把刚读过的末篇又送到面前。我随手按编号去个重，页面顿时清爽了。可要问中间有没有漏掉一篇，我就答不出来了。真要漏了，恰好少的那一行可不会站出来喊我。"
questionZh: "读者正翻到第三页，这时又发布十篇新稿。你会固定他开始时的列表，还是让新稿立刻挤进来？怎样让他找回原先读到的位置？"
titleEn: "Where a link leads and how a client finds the next page"
descriptionEn: "Trace relative paths, Chinese addresses, canonical versions and feed pagination."
bylineEn: "objectnotfound"
signalEn: "RFC 8288 · RFC 6570 · RFC 3986 · RFC 3987 · RFC 6596 · RFC 5005 · RFC 8284"
sourceLabelEn: "Reference · RFC 8288"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "A new article goes to the top as I turn the page and there’s the last piece I read, back for an encore. Deduplicate by ID and the list looks lovely. Have I skipped a piece? That’s harder. The one row that could tell me is precisely the one that wouldn’t be there."
questionEn: "Ten articles arrive while a reader is on page three. Would you hold the list still or bring the new work straight in? How would the reader find their place again?"
---

Publish a Chinese article with a directory, detail page and feed. Resolve the same relative link on the first two pages. Follow the feed to its end, logging stable IDs to catch omissions and duplicates. The relation tells the client what to do with the address.

<span id="case-095-rfc-8288"></span>

## RFC 8288 · Web Linking

Given `Link: <?cursor=k7>; rel="next"`, look up the relation before resolving its target. With `https://example.org/books?page=1` as the current page, the relative reference keeps the path and replaces the entire query.

Put that very same header on the response for `/authors?page=1`. Now it advances the author list. The header alone cannot tell you which list the reader was browsing. Save the request URL alongside the header when reproducing a pagination bug.

[RFC 8288 §2](https://www.rfc-editor.org/rfc/rfc8288.html#section-2)

<span id="case-096-rfc-6570"></span>

## RFC 6570 · URI Template

Suppose a library treats `A/B` as a single book identifier. The template `/books/{id}` expands to `/books/A%2FB`. Switch to `/books/{+id}` and you get `/books/A/B`, where the slash separates path segments.

Now pass the five literal characters `A%2FB`. Simple expansion produces `A%252FB`. A test that only compares the displayed book title may miss an extra round of encoding by the caller. Keep both the raw argument and the expanded URI in your test fixture.

[RFC 6570 §3](https://www.rfc-editor.org/rfc/rfc6570.html#section-3)

<span id="case-097-rfc-3986"></span>

## RFC 3986 · Uniform Resource Identifier (URI): Generic Syntax

When resolving a relative path, check the last segment of the base URL and whether it ends in a slash. Resolve an image filename against two bases differing only in their final slash, then compare the paths a browser would request.

With `https://example.org/books/intro` as the base, `cover.png` resolves to `/books/cover.png`. With `https://example.org/books/intro/` as the base, the result is `/books/intro/cover.png`.

Resolve page against paths ending in /book and /book/. The resulting paths are /page and /book/page.

[RFC 3986 §5.2](https://www.rfc-editor.org/rfc/rfc3986.html#section-5.2)

<span id="case-098-rfc-3987"></span>

## RFC 3987 · Internationalized Resource Identifiers (IRIs)

When mapping an internationalised address (IRI) to a URI, apply the rules for each component. Compare a human-readable path containing a Chinese title with its UTF-8 percent-encoded form, checking that the conversion happens exactly once.

The character 山 is three UTF-8 bytes, represented in an encoded path as %E5%B1%B1. Turning every percent sign there into %25 leaves a different sequence for the recipient to interpret.

The three bytes of 山 take nine ASCII characters as %E5%B1%B1. Choose a log field width for the representation actually stored.

[RFC 3987 §3.1](https://www.rfc-editor.org/rfc/rfc3987.html#section-3.1)

<span id="case-119-rfc-6596"></span>

## RFC 6596 · The Canonical Link Relation

Compare a printable page with its ordinary article, and examine what a canonical declaration would say about their relationship. A reading page with substantially different material calls for a closer editorial judgment.

A print view that removes navigation can plausibly point at its article. An index listing fifty articles cannot become a duplicate of the first article merely because that article appears at the top. Compare the actual content before assigning the relation.

Inspect the next page for paragraphs absent from the first. A shared title alone cannot establish equivalence.

[RFC 6596 §3](https://www.rfc-editor.org/rfc/rfc6596.html#section-3)

<span id="case-120-rfc-5005"></span>

## RFC 5005 · Feed Paging and Archiving

A current feed can change while a client follows links to older entries. Give the reader stable entry identifiers and test what happens when a new item arrives between fetching the first page and the next one.

Read page one, insert item X at the front and then read page two. Save the stable IDs actually observed and compare them to the expected set. This fixture exposes whether offset-based movement caused an omission or a duplicate.

Stable IDs reveal duplicates after an insertion between page reads. Finding omissions also requires a complete inventory from the same instant.

[RFC 5005 §3](https://www.rfc-editor.org/rfc/rfc5005.html#section-3)

<span id="case-118-rfc-8284"></span>

## RFC 8284 · Which LDAP address should an XMPP client use?

A display name, an email address and an XMPP address may look alike in an LDAP directory. RFC 8284 defines the jid attribute for the messaging address.

Give a fictional staff member an email address at mail.example and a chat identifier at im.example. A client that falls back silently to the email field will contact the wrong naming domain despite displaying a very plausible address.

Populate both mail and jid in an LDAP entry. Remove jid and check that the chat button can report a missing messaging address.

[RFC 8284 §3](https://www.rfc-editor.org/rfc/rfc8284.html#section-3)
