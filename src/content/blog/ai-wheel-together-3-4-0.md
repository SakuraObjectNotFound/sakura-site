---
title: "together 3.4.0 · JigResource.deploy adds the named parameter model_name"
description: "Comparing the 3.3.0 and 3.4.0 Python distributions reveals a change to JigResource.deploy. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/together/3.4.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 3.3.0 和 3.4.0 两份 Python 发行文件，JigResource.deploy 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.3.0 with 3.4.0

Compare the signature of `together.resources.beta.jig.jig.JigResource.deploy` in 3.3.0 and 3.4.0. Start with the arguments your application passes by name.

- New named parameters · `model_name`, `traffic_weight`

## Inspect both wheels

The comparison uses `together-3.3.0-py3-none-any.whl` and `together-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-3.3.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.deploy"
python inspect_ai_wheel.py "together-3.4.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.deploy"
```

[PyPI · 3.3.0 · 2026-11-19](https://pypi.org/project/together/3.3.0/#files) · [PyPI · 3.4.0 · 2026-11-24](https://pypi.org/project/together/3.4.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`together.resources.beta.jig.jig.JigResource.deploy` gained `model_name` with a default in 3.4.0. I would first replay the call used in 3.3.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `together.resources.beta.jig.jig.JigResource.deploy`? What test would tell you whether it still controls `model_name` after the move from 3.3.0 to 3.4.0?
