---
title: "openrouter 0.1.3 · ListGuardrailsData.serialize_model appears in the wheel"
description: "Spot the difference in two wheels. This time it’s a whole definition. openrouter 0.1.3 defines ListGuardrailsData.serialize_model. The same path in 0.1.2 has no matching definition."
pubDate: 2026-01-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-22", "source": "https://pypi.org/project/openrouter/0.1.3/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "两份源码玩找不同，这回多了一整段定义。openrouter 0.1.2 → 0.1.3，新版源码里找到了 ListGuardrailsData.serialize_model，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.1.2 with 0.1.3

The inspected source contains a definition for `openrouter.operations.listguardrails.ListGuardrailsData.serialize_model` in 0.1.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `handler`

Parameters with no declared default include `handler`.

## Inspect both wheels

The comparison uses `openrouter-0.1.2-py3-none-any.whl` and `openrouter-0.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-0.1.2-py3-none-any.whl" "openrouter.operations.listguardrails.ListGuardrailsData.serialize_model"
python inspect_ai_wheel.py "openrouter-0.1.3-py3-none-any.whl" "openrouter.operations.listguardrails.ListGuardrailsData.serialize_model"
```

[PyPI · 0.1.2 · 2026-01-21](https://pypi.org/project/openrouter/0.1.2/#files) · [PyPI · 0.1.3 · 2026-01-22](https://pypi.org/project/openrouter/0.1.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `serialize_model`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 0.1.3 source contains a synchronous definition for `openrouter.operations.listguardrails.ListGuardrailsData.serialize_model`. The scan found none at that path in 0.1.2. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.1.2 and 0.1.3, where should it check whether `serialize_model` is available?
