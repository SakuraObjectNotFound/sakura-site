---
title: "mlflow-skinny 3.15.0 · api.get_config adds the named parameter request"
description: "Compare api.get_config in mlflow-skinny 3.14.0 and 3.15.0. The newer signature names request explicitly. Start this round of spot the difference inside the parentheses."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/mlflow-skinny/3.15.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "从 mlflow-skinny 3.14.0 升到 3.15.0，request 出现在 api.get_config 的显式形参里。这次找不同，从括号里开始。"
updatedDate: 2026-12-12
---

## Comparing 3.14.0 with 3.15.0

Compare the signature of `mlflow.server.assistant.api.get_config` in 3.14.0 and 3.15.0. Start with the arguments your application passes by name.

- New named parameters · `request`
- New names without a default · `request`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.14.0-py3-none-any.whl` and `mlflow_skinny-3.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.14.0-py3-none-any.whl" "mlflow.server.assistant.api.get_config"
python inspect_ai_wheel.py "mlflow_skinny-3.15.0-py3-none-any.whl" "mlflow.server.assistant.api.get_config"
```

[PyPI · 3.14.0 · 2026-06-17](https://pypi.org/project/mlflow-skinny/3.14.0/#files) · [PyPI · 3.15.0 · 2026-07-31](https://pypi.org/project/mlflow-skinny/3.15.0/#files)

## A regression check for your project

Find a call to `get_config` in your tests that worked with 3.14.0. Bind its arguments against the 3.15.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would keep one call to `mlflow.server.assistant.api.get_config` that omits `request`. The 3.14.0 signature did not require it, but 3.15.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `request`? What should happen if it reaches `get_config` without that value?
