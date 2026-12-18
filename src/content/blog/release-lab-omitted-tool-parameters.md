---
title: "Who supplies an omitted tool argument?"
description: "Compare a missing limit, zero and three in a catalogue query. Then test a JSON null separately to see where the default applies."
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "guide", "topic": "connections"}
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "查目录时分别省略 limit、传 0、传 3，再单独试一次 JSON null，追踪默认条数来自哪一层。"
---

LangChain4j 1.15.0 added defaults for tool parameters. A paginated lookup with no limit, an explicit zero and an explicit three gives you three distinct requests to inspect. [langchain4j/langchain4j 1.15.0 · 2026-05-15](https://github.com/langchain4j/langchain4j/releases/tag/1.15.0)

## A default of ten and an explicit zero

Give a read-only catalogue lookup a default page size of ten. Send the three argument objects through the tool execution path and record the value on entry to the method. Check for ten when the member is absent and three when supplied. Specify the business rule for zero separately, such as an empty page or an argument error. A JSON null deserves its own fixture and an observation from the version you run.

## Reflections

A front-end object initialized to ten can fill in the value before the tool ever sees the request. Keep the argument object at the tool boundary so you can locate the step that supplied it.

## A question to consider

For which parameters does a caller have a legitimate reason to send zero?
