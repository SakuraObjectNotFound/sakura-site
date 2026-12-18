---
title: "Finding the correct restart point for an agent"
description: "Restart a JVM after assigning a manuscript ID. Compare the resumed step, summary and ledger for duplicate writes."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "给稿件分配编号后重启 JVM。核对恢复位置、摘要和台账，判断编号有没有被分配两次。"
---

LangChain4j 1.13.0 made agent execution state persistable and recoverable. A restart test needs an observable side effect. Otherwise a complete rerun can look exactly like a successful resume. [langchain4j/langchain4j 1.13.0 · 2026-04-09](https://github.com/langchain4j/langchain4j/releases/tag/1.13.0)

## Count manuscript IDs across a restart

Use three steps: assign a manuscript number, read the manuscript and produce a summary. Have the first step append the number to a test ledger. Save the execution after the second step, stop the process and resume in another JVM. Look for one number in the ledger and a completed summary. Match the number in that summary to the original entry.

## Reflections

Recording a business event and persisting a checkpoint are two operations. A final paragraph of plausible prose tells you little about what happened between them.

## A question to consider

Between which two operations would a restart make a duplicate easiest to see?
