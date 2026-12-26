---
title: "An MCP compatibility rehearsal from draft to interactive form"
description: "Test specification status and client capabilities with a text-only fallback client."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "Model Context Protocol"]
draft: false
summaryZh: "按规范状态和客户端能力安排验收，准备一个只能显示文本的后备客户端。"
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://blog.modelcontextprotocol.io/posts/mcp-turns-two/", "publisher": "Model Context Protocol"}
---
The same application opens as a form on my computer and as a line of text in another chat window. That line still needs to tell me which application this is, how far it has got and what I should do next.

Each window belongs to a client. The clients use MCP, the Model Context Protocol, to ask a server for a lookup. The server returns the result. Whether it appears as a form also depends on the client.

Use a fictional application A-17. The form first says “Incomplete. Please attach the receipt.” Disconnect. A tester records the receipt on the server and changes the status to “Under review. Please wait for an update.” Reconnect under the same account with the text client. Expect “A-17. Under review. Please wait for an update.” If it still asks for a receipt, compare the service response with what the screen kept from the previous session.

A-17 is fictional. I read the 2026 MCP announcements in two passes, comparing the May candidate with the July specification first, then looking at extensions such as interactive forms.

<span id="case-ai-desk-mcp-candidate-migration"></span>

## 05-21 · The May MCP release candidate gives teams a migration target

The MCP project published a release candidate for its July specification. It outlined a stateless protocol core, an extensions framework and a deprecation policy. The May 21 text gave developers a candidate to validate. [Model Context Protocol · 2026-05-21](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)

**Record a call before migration**

For an internal documentation tool, record the client version, server version and negotiated capabilities together. Try listing the catalogue, reading one known entry and requesting a missing entry. Keep observations from the candidate implementation separate from the versions already serving colleagues.

<span id="case-ai-desk-mcp-july-specification"></span>

## 07-28 · The July MCP specification moves to a stateless protocol core

The MCP project published its July 28 specification with a stateless protocol core, cacheable list results and updated SDKs. Applications still need to decide where their business state belongs. [Model Context Protocol · 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

**Repeat the lookup**

Close the connection. In a fresh window ask, “Check that one again.” If this request contains neither A-17 nor any other identifying detail, how could the server know which application you mean? Have the client include A-17 on each call and try again under the same identity. The record survives the connection. The server checks access separately using the verified identity.

<span id="case-ai-desk-interactive-tool-results"></span>

## 01-26 · An MCP tool result can now be an interactive form

The MCP project released its first official extension, MCP Apps. A compatible client can render an interactive tool result inside a conversation, including a form, a chart or a dashboard. [Model Context Protocol · 2026-01-26](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/)

**Reserve a room**

Consider room booking. A lookup could show rooms and times for the user to select. Making the booking is a separate action. One useful acceptance check is to open the selection screen, leave it, then inspect the calendar. It should still show the room as available.

<span id="case-ai-desk-mcp-two-years"></span>

## 11-24 · Reading stable extensions and drafts in MCP’s two-year review

The MCP project’s two-year review described enterprise-managed authorization as a stable extension and file-transfer work as a prototype. The two items carried different maturity labels in the same announcement. [Model Context Protocol · 2026-11-24](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/)

**Does my client support the feature in the announcement?**

For a team technology review, record the date, maturity and support in your own client alongside each feature name. “Stable extension, client support to be checked” points the next reader to release notes. A separate entry for a prototype keeps the project schedule from treating it as a delivery commitment.

## Reflection

I slide the receipt under the glass. My phone pings. “Please supply your receipt.” I might still have my hand through the slot. Put the time of the lookup next to the time the clerk logged the receipt. Both accounts could be true, and I’d be the one making a second trip.

## A question to consider

A-17 has passed review. Collection is at the front desk on Friday. The form won’t open, and you can send just one text to someone with several applications pending. What goes in the message?
