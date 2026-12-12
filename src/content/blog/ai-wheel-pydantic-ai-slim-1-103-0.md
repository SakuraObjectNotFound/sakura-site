---
title: "pydantic-ai-slim 1.103.0 · ag_ui.run_ag_ui adds the named parameter allowed_file_url_force_download"
description: "Comparing the 1.102.0 and 1.103.0 Python distributions reveals a change to ag_ui.run_ag_ui. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/pydantic-ai-slim/1.103.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 1.102.0 和 1.103.0 两份 Python 发行文件，ag_ui.run_ag_ui 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.102.0 with 1.103.0

Compare the signature of `pydantic_ai.ag_ui.run_ag_ui` in 1.102.0 and 1.103.0. Start with the arguments your application passes by name.

- New named parameters · `allowed_file_url_force_download`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.102.0-py3-none-any.whl` and `pydantic_ai_slim-1.103.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.102.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
python inspect_ai_wheel.py "pydantic_ai_slim-1.103.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
```

[PyPI · 1.102.0 · 2026-05-23](https://pypi.org/project/pydantic-ai-slim/1.102.0/#files) · [PyPI · 1.103.0 · 2026-05-27](https://pypi.org/project/pydantic-ai-slim/1.103.0/#files)

## A regression check for your project

Take a working 1.102.0 call to `run_ag_ui` and repeat it on 1.103.0 with the same arguments. Then pass `allowed_file_url_force_download` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.103.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `allowed_file_url_force_download` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `run_ag_ui` use when you omit `allowed_file_url_force_download` in 1.103.0? Which observable result would you compare with 1.102.0?
