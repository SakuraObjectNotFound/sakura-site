---
title: "Who supplies an omitted tool argument?"
description: "The caller left a blank. Who pencilled in the number? LangChain4j 1.15.0 added defaults for tool parameters. A paginated lookup with no limit, an explicit zero and an explicit three gives you three distinct requests to inspect."
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "参数留白以后，谁在幕后填了那个数字？LangChain4j 1.15.0 支持给 @Tool 参数设置默认值。做分页查询时，省略 limit、显式给出 0 和给出 3 是三份不同的请求。"
---

LangChain4j 1.15.0 added defaults for tool parameters. A paginated lookup with no limit, an explicit zero and an explicit three gives you three distinct requests to inspect. [langchain4j/langchain4j 1.15.0 · 2026-05-15](https://github.com/langchain4j/langchain4j/releases/tag/1.15.0)

## Try it in your project

Give a read-only catalogue lookup a default page size of ten. Send the three argument objects through the tool execution path and record the value on entry to the method. Check for ten when the member is absent and three when supplied. Specify the business rule for zero separately, such as an empty page or an argument error. A JSON null deserves its own fixture and an observation from the version you run.

## Reflections

A front-end object initialized to ten can fill in the value before the tool ever sees the request. Keep the argument object at the tool boundary so you can locate the step that supplied it.

## A question to consider

For which parameters does a caller have a legitimate reason to send zero?
