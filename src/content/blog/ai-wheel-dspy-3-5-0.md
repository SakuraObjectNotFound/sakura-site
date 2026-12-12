---
title: "dspy 3.5.0 · execution.prepare adds the named parameter options"
description: "Comparing the 3.4.1 and 3.5.0 Python distributions reveals a change to execution.prepare. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/dspy/3.5.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.4.1 和 3.5.0 两份 Python 发行文件，execution.prepare 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.4.1 with 3.5.0

Compare the signature of `dspy.clients.execution.prepare` in 3.4.1 and 3.5.0. Start with the arguments your application passes by name.

- New named parameters · `options`, `cache`, `rollout_id`
- Names found only in the earlier definition · `messages`, `kwargs`, `direct`
- New names without a default · `options`
- Names formerly required in the definition · `messages`, `kwargs`

## Inspect both wheels

The comparison uses `dspy-3.4.1-py3-none-any.whl` and `dspy-3.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.clients.execution.prepare"
python inspect_ai_wheel.py "dspy-3.5.0-py3-none-any.whl" "dspy.clients.execution.prepare"
```

[PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/dspy/3.5.0/#files)

## A regression check for your project

Find a call to `prepare` in your tests that worked with 3.4.1. Bind its arguments against the 3.5.0 signature. Record where `options` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

`dspy.clients.execution.prepare` requires `options` in 3.5.0. The name `messages` from 3.4.1 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `dspy.clients.execution.prepare`? What test would tell you whether it still controls `options` after the move from 3.4.1 to 3.5.0?
