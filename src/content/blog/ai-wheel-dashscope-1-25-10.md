---
title: "dashscope 1.25.10 · SessionManager.reset appears in the wheel"
description: "A new face. Read its introduction in the source. dashscope 1.25.10 defines SessionManager.reset. The same path in 1.25.9 has no matching definition."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/dashscope/1.25.10/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "多了一位新面孔，先看看它在源码里怎么自我介绍。dashscope 1.25.9 → 1.25.10，新版源码里找到了 SessionManager.reset，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.25.9 with 1.25.10

The inspected source contains a definition for `dashscope.common.session_manager.SessionManager.reset` in 1.25.10. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `dashscope-1.25.9-py3-none-any.whl` and `dashscope-1.25.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.25.9-py3-none-any.whl" "dashscope.common.session_manager.SessionManager.reset"
python inspect_ai_wheel.py "dashscope-1.25.10-py3-none-any.whl" "dashscope.common.session_manager.SessionManager.reset"
```

[PyPI · 1.25.9 · 2026-01-21](https://pypi.org/project/dashscope/1.25.9/#files) · [PyPI · 1.25.10 · 2026-01-29](https://pypi.org/project/dashscope/1.25.10/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `reset`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 1.25.10 source contains a synchronous definition for `dashscope.common.session_manager.SessionManager.reset`. The scan found none at that path in 1.25.9. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.25.9 and 1.25.10, where should it check whether `reset` is available?
