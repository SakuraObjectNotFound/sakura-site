---
title: "crewai 1.8.0 · ConsoleFormatter.handle_knowledge_retrieval_completed 增加显式参数 search_query"
description: "对照 crewai 的 1.7.2 和 1.8.0 两份 Python 发行文件，ConsoleFormatter.handle_knowledge_retrieval_completed 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-08", "source": "https://pypi.org/project/crewai/1.8.0/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.7.2 到 1.8.0 的变化

从 1.7.2 升到 1.8.0 时，先看 `crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `search_query`
- 旧版单有的形参 · `agent_branch`, `crew_tree`
- 新增无默认值项 · `search_query`
- 旧版单有的无默认值项 · `agent_branch`, `crew_tree`

## 对照发行文件

对照对象是 `crewai-1.7.2-py3-none-any.whl` 与 `crewai-1.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "crewai-1.7.2-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
python inspect_ai_wheel.py "crewai-1.8.0-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
```

[PyPI · 1.7.2 · 2025-12-19](https://pypi.org/project/crewai/1.7.2/#files) · [PyPI · 1.8.0 · 2026-01-08](https://pypi.org/project/crewai/1.8.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.7.2 上跑通过的 `handle_knowledge_retrieval_completed` 调用。把原参数按 1.8.0 的签名绑定一次，查清 `search_query` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` 在 1.8.0 要求提供 `search_query`，而 1.7.2 里的 `agent_branch` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` 的参数？从 1.7.2 升到 1.8.0 后，怎样用一次测试查明 `search_query` 是否仍由这一层决定？
