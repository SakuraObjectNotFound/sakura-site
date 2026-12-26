---
category: "technology"
weight: 95
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc8288.html"
sourceDate: "2026-12-22"
titleZh: "一个链接指向哪里，下一页又从哪里来"
descriptionZh: "算出同一条相对链接的两个去处，再翻两页会更新的订阅，找出一次重复和一次漏读。"
bylineZh: "objectnotfound"
signalZh: "RFC 8288 · RFC 6570 · RFC 3986 · RFC 3987 · RFC 6596 · RFC 5005 · RFC 8284"
sourceLabelZh: "对照文档 · RFC 8288"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "好心给朋友指个路，“第三页，头一篇就是。”等他回一句“你怎么改看这个了”，我才发觉咱俩说的都是第三页，看的却是两篇文章。赶紧翻回去找。怪了，刚才还在那儿呢。"
questionZh: "按发布时间从新到旧排，同一秒发的文章再按编号从大到小排。朋友说记下时间就能接着读。偏巧这一秒发了三篇，我才读到第二篇。书签上再添点什么，才能把他领到第三篇？"
titleEn: "Where a link leads and how a client finds the next page"
descriptionEn: "Resolve a relative link against two base URLs, then trace duplicate and missing posts as a feed changes between page requests."
bylineEn: "objectnotfound"
signalEn: "RFC 8288 · RFC 6570 · RFC 3986 · RFC 3987 · RFC 6596 · RFC 5005 · RFC 8284"
sourceLabelEn: "Reference · RFC 8288"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "“Page three, right at the top,” I tell a friend. Back comes a message. “Since when have you been interested in that?” We’re both on page three and reading entirely different articles. I hurry back to look. I could have sworn it was right there."
questionEn: "Articles run newest first, with higher IDs first for ties. A friend says the time alone will do for a bookmark. Three posts went up in the same second and I stopped after the second post. What else needs to go on that bookmark to take my friend straight to the third?"
---
A reader clicked Next twice. One link led up a directory. The other reached the right URL but repeated the last item on the previous page. Two addresses and five IDs are enough to separate the problems.

Assume the document sets no separate base URL. The link target is `next` in both pages. Where does the browser put it?

| Current URL | Resolved path |
| --- | --- |
| `https://example.org/books/` | `/books/next` |
| `https://example.org/books` | `/next` |

The final slash decides whether `books` stays in the directory path or gets replaced by `next`. Record the resolved URL before comparing the two pages.

## Resolve the destination before following it

<span id="case-097-rfc-3986"></span>

### RFC 3986 · Uniform Resource Identifier (URI): Generic Syntax

Write /books/intro on paper. To resolve the relative name cover.png, work backwards to the first slash. Put a finger on it. Keep everything up to and including the slash and replace what follows with the filename.

That gives /books/cover.png. Now try /books/intro/ with the extra slash. Your finger lands at the very end. There’s nothing to its right, so the result is /books/intro/cover.png.

If Next took you to the wrong directory, check the slash. Right address but a familiar article? Skip down to the list beginning A, B, C.

[RFC 3986 §5.2](https://www.rfc-editor.org/rfc/rfc3986.html#section-5.2)

<span id="case-095-rfc-8288"></span>

### RFC 8288 · Web Linking

Given `Link: <?cursor=k7>; rel="next"`, look up the relation before resolving its target. With `https://example.org/books?page=1` as the current page, the relative reference keeps the path and replaces the entire query.

Put that very same header on the response for `/authors?page=1`. Now it advances the author list. The header alone cannot tell you which list the reader was browsing. Save the request URL alongside the header when reproducing a pagination bug.

[RFC 8288 §2](https://www.rfc-editor.org/rfc/rfc8288.html#section-2)

<span id="case-096-rfc-6570"></span>

### RFC 6570 · URI Template

Suppose a library treats `A/B` as a single book identifier. The template `/books/{id}` expands to `/books/A%2FB`. Switch to `/books/{+id}` and you get `/books/A/B`, where the slash separates path segments.

Now pass the five literal characters `A%2FB`. Simple expansion produces `A%252FB`. A test that only compares the displayed book title may miss an extra round of encoding by the caller. Keep both the raw argument and the expanded URI in your test fixture.

[RFC 6570 §3](https://www.rfc-editor.org/rfc/rfc6570.html#section-3)

<span id="case-098-rfc-3987"></span>

### RFC 3987 · Internationalized Resource Identifiers (IRIs)

When mapping an internationalised address (IRI) to a URI, apply the rules for each component. Compare a human-readable path containing a Chinese title with its UTF-8 percent-encoded form, checking that the conversion happens exactly once.

The character 山 is three UTF-8 bytes, represented in an encoded path as %E5%B1%B1. Turning every percent sign there into %25 leaves a different sequence for the recipient to interpret.

The three bytes of 山 take nine ASCII characters as %E5%B1%B1. Choose a log field width for the representation actually stored.

[RFC 3987 §3.1](https://www.rfc-editor.org/rfc/rfc3987.html#section-3.1)

## The address is right. Why did B turn up again?

Start with `A B C D E`, newest first, two per page. After A and B, skip the first two entries. Insert X at the front before that second request and you get B and C. Start over and delete A before the second request. Now you get D and E, skipping C. Deduplication handles the first symptom. The second takes a separate completeness check.

<span id="case-120-rfc-5005"></span>

### RFC 5005 · Feed Paging and Archiving

A current feed can change while a client follows links to older entries. Give the reader stable entry identifiers and test what happens when a new item arrives between fetching the first page and the next one.

Read page one, insert item X at the front and then read page two. Save the stable IDs actually observed and compare them to the expected set. This fixture exposes whether offset-based movement caused an omission or a duplicate.

Stable IDs reveal duplicates after an insertion between page reads. Finding omissions also requires a complete inventory from the same instant.

[RFC 5005 §3](https://www.rfc-editor.org/rfc/rfc5005.html#section-3)

<span id="case-119-rfc-6596"></span>

### RFC 6596 · The Canonical Link Relation

Compare a printable page with its ordinary article, and examine what a canonical declaration would say about their relationship. A reading page with substantially different material calls for a closer editorial judgment.

A print view that removes navigation can plausibly point at its article. An index listing fifty articles cannot become a duplicate of the first article merely because that article appears at the top. Compare the actual content before assigning the relation.

Inspect the next page for paragraphs absent from the first. A shared title alone cannot establish equivalence.

[RFC 6596 §3](https://www.rfc-editor.org/rfc/rfc6596.html#section-3)

## Apply the same distinction to a contact directory

<span id="case-118-rfc-8284"></span>

### RFC 8284 · Which LDAP address should an XMPP client use?

A display name, an email address and an XMPP address may look alike in an LDAP directory. RFC 8284 defines the jid attribute for the messaging address.

Give a fictional staff member an email address at mail.example and a chat identifier at im.example. A client that falls back silently to the email field will contact the wrong naming domain despite displaying a very plausible address.

Populate both mail and jid in an LDAP entry. Remove jid and check that the chat button can report a missing messaging address.

[RFC 8284 §3](https://www.rfc-editor.org/rfc/rfc8284.html#section-3)

If the feed already looks older than the editor’s copy, compare the two responses. [Why a reader still sees yesterday’s article](/reading/field-publishing-cache/)
