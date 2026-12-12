---
title: "langchain-core 1.4.8 · BaseTool.model_copy appears in the wheel"
description: "A comparison of langchain-core 1.4.7 and 1.4.8 locates a change at BaseTool.model_copy. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/langchain-core/1.4.8/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain-core 1.4.7 与 1.4.8 的 Python 源文件，本次记录定位到 BaseTool.model_copy。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.4.7 with 1.4.8

The inspected source contains a definition for `langchain_core.tools.base.BaseTool.model_copy` in 1.4.8. The corresponding path in the other wheel has no matching definition.

Named parameters: `update`, `deep`

## Inspect both wheels

The comparison uses `langchain_core-1.4.7-py3-none-any.whl` and `langchain_core-1.4.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-1.4.7-py3-none-any.whl" "langchain_core.tools.base.BaseTool.model_copy"
python inspect_ai_wheel.py "langchain_core-1.4.8-py3-none-any.whl" "langchain_core.tools.base.BaseTool.model_copy"
```

[PyPI · 1.4.7 · 2026-06-12](https://pypi.org/project/langchain-core/1.4.7/#files) · [PyPI · 1.4.8 · 2026-06-18](https://pypi.org/project/langchain-core/1.4.8/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `model_copy`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `model_copy` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.4.7 and 1.4.8, where should it check whether `model_copy` is available?
