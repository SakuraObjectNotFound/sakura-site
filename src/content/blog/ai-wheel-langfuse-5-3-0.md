---
title: "langfuse 5.3.0 · EvaluatorType.visit adds the named parameter decision_model"
description: "Comparing the 5.2.0 and 5.3.0 Python distributions reveals a change to EvaluatorType.visit. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/langfuse/5.3.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langfuse 的 5.2.0 和 5.3.0 两份 Python 发行文件，EvaluatorType.visit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.2.0 with 5.3.0

Compare the signature of `langfuse.api.evaluation_commons.types.evaluator_type.EvaluatorType.visit` in 5.2.0 and 5.3.0. Start with the arguments your application passes by name.

- New named parameters · `decision_model`
- New names without a default · `decision_model`

## Inspect both wheels

The comparison uses `langfuse-5.2.0-py3-none-any.whl` and `langfuse-5.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langfuse-5.2.0-py3-none-any.whl" "langfuse.api.evaluation_commons.types.evaluator_type.EvaluatorType.visit"
python inspect_ai_wheel.py "langfuse-5.3.0-py3-none-any.whl" "langfuse.api.evaluation_commons.types.evaluator_type.EvaluatorType.visit"
```

[PyPI · 5.2.0 · 2026-11-05](https://pypi.org/project/langfuse/5.2.0/#files) · [PyPI · 5.3.0 · 2026-12-02](https://pypi.org/project/langfuse/5.3.0/#files)

## A regression check for your project

Find a call to `visit` in your tests that worked with 5.2.0. Bind its arguments against the 5.3.0 signature. Record where `decision_model` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `decision_model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `decision_model`? What should happen if it reaches `visit` without that value?
