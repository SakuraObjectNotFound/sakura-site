---
title: "混合检索的过滤条件要跑过两条查询路径"
description: "LangChain4j 1.17.0 修复了 Elasticsearch 混合搜索全文分支的过滤条件。只检查融合后的第一条结果，可能漏掉另一条分支里的错配。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-06-27，本站首次发布于 2026-12-12。

LangChain4j 1.17.0 修复了 Elasticsearch 混合搜索全文分支的过滤条件。只检查融合后的第一条结果，可能漏掉另一条分支里的错配。 [langchain4j/langchain4j 1.17.0 · 2026-06-26](https://github.com/langchain4j/langchain4j/releases/tag/1.17.0)

## 在项目里验证

在本地索引放两条虚构的产品手册，都含相同的罕见型号，分别标记 A、B。查询该型号并要求只返回 A，先单独查看全文命中，再查看向量候选，最后查看融合列表。把召回上限设得能容纳两条。整张结果中若出现 B，记录它第一次出现在哪份列表。

## 读后有感

命中数和第一名都可能看起来正常。为验收样本选一个本来很容易被召回、但必须被排除的文档，过滤才经得起检验。

## 思考

如果只能记录一份中间列表，哪一份最有助于调查误召回？
