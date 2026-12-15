---
title: "crewai 1.8.0 · ConsoleFormatter.handle_knowledge_retrieval_completed adds the named parameter search_query"
description: "Meet the new arrival. Did it bring a default? crewai 1.8.0 adds search_query to the named parameters of ConsoleFormatter.handle_knowledge_retrieval_completed compared with 1.7.2."
pubDate: 2026-01-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-08", "source": "https://pypi.org/project/crewai/1.8.0/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？crewai 1.7.2 → 1.8.0，ConsoleFormatter.handle_knowledge_retrieval_completed 新增显式参数 search_query。"
updatedDate: 2026-12-12
---

## Comparing 1.7.2 with 1.8.0

Compare the signature of `crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` in 1.7.2 and 1.8.0. Start with the arguments your application passes by name.

- New named parameters · `search_query`
- Names found only in the earlier definition · `agent_branch`, `crew_tree`
- New names without a default · `search_query`
- Names formerly required in the definition · `agent_branch`, `crew_tree`

## Inspect both wheels

The comparison uses `crewai-1.7.2-py3-none-any.whl` and `crewai-1.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.7.2-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
python inspect_ai_wheel.py "crewai-1.8.0-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
```

[PyPI · 1.7.2 · 2025-12-19](https://pypi.org/project/crewai/1.7.2/#files) · [PyPI · 1.8.0 · 2026-01-08](https://pypi.org/project/crewai/1.8.0/#files)

## A regression check for your project

Find a call to `handle_knowledge_retrieval_completed` in your tests that worked with 1.7.2. Bind its arguments against the 1.8.0 signature. Record where `search_query` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

`crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` requires `search_query` in 1.8.0. The name `agent_branch` from 1.7.2 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed`? What test would tell you whether it still controls `search_query` after the move from 1.7.2 to 1.8.0?
