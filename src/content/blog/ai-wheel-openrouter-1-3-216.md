---
title: "openrouter 1.3.216 · BatchImageGenerationImage.serialize_model appears in the wheel"
description: "Which parameters did the new definition bring along? openrouter 1.3.216 defines BatchImageGenerationImage.serialize_model. The same path in 1.3.215 has no matching definition."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/openrouter/1.3.216/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "多出来的定义带了哪些形参来报到？openrouter 1.3.215 → 1.3.216，新版源码里找到了 BatchImageGenerationImage.serialize_model，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.3.215 with 1.3.216

The inspected source contains a definition for `openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model` in 1.3.216. The corresponding path in the other wheel has no matching definition.

Named parameters: `handler`

Parameters with no declared default include `handler`.

## Inspect both wheels

The comparison uses `openrouter-1.3.215-py3-none-any.whl` and `openrouter-1.3.216-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-1.3.215-py3-none-any.whl" "openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model"
python inspect_ai_wheel.py "openrouter-1.3.216-py3-none-any.whl" "openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model"
```

[PyPI · 1.3.215 · 2026-11-30](https://pypi.org/project/openrouter/1.3.215/#files) · [PyPI · 1.3.216 · 2026-11-30](https://pypi.org/project/openrouter/1.3.216/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `serialize_model`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

The 1.3.216 source contains a synchronous definition for `openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model`. The scan found none at that path in 1.3.215. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.3.215 and 1.3.216, where should it check whether `serialize_model` is available?
