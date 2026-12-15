---
title: "langchain-core 1.4.8 · BaseTool.model_copy appears in the wheel"
description: "Check the address before putting this name on speed dial. langchain-core 1.4.8 defines BaseTool.model_copy. The same path in 1.4.7 has no matching definition."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/langchain-core/1.4.8/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。langchain-core 1.4.7 → 1.4.8，新版源码里找到了 BaseTool.model_copy，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.4.7 with 1.4.8

The inspected source contains a definition for `langchain_core.tools.base.BaseTool.model_copy` in 1.4.8. The corresponding path in the other wheel has no matching definition.

Named parameters: `update`, `deep`

## Inspect both wheels

The comparison uses `langchain_core-1.4.7-py3-none-any.whl` and `langchain_core-1.4.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-1.4.7-py3-none-any.whl" "langchain_core.tools.base.BaseTool.model_copy"
python inspect_ai_wheel.py "langchain_core-1.4.8-py3-none-any.whl" "langchain_core.tools.base.BaseTool.model_copy"
```

[PyPI · 1.4.7 · 2026-06-12](https://pypi.org/project/langchain-core/1.4.7/#files) · [PyPI · 1.4.8 · 2026-06-18](https://pypi.org/project/langchain-core/1.4.8/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `model_copy`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

The 1.4.8 source contains a synchronous definition for `langchain_core.tools.base.BaseTool.model_copy`. The scan found none at that path in 1.4.7. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.4.7 and 1.4.8, where should it check whether `model_copy` is available?
