---
title: "The May MCP release candidate gives teams a migration target"
description: "Record both ends of a tool call under the candidate specification so you can replay it against the published version."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/", "publisher": "Model Context Protocol"}
tags: ["AI News", "Model Context Protocol"]
featured: false
draft: false
summaryZh: "在客户端和服务端分别记下协议版本。保留一份候选稿期间的工具调用，等规范定稿再比较。"
updatedDate: "2026-12-18"
---

The MCP project published a release candidate for its July specification. It outlined a stateless protocol core, an extensions framework and a deprecation policy. The May 21 text gave developers a candidate to validate. [Model Context Protocol · 2026-05-21](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)

## Exercise · Record a call before migration

For an internal documentation tool, record the client version, server version and negotiated capabilities together. Try listing the catalogue, reading one known entry and requesting a missing entry. Keep observations from the candidate implementation separate from the versions already serving colleagues.

[More AI news from this month](/ai/news/#m-2026-05)

## Reflections

A compatibility table with version numbers gives the next maintainer a test they can repeat with the same inputs.

## A question to consider

Which existing behaviour would you record before updating either end?
