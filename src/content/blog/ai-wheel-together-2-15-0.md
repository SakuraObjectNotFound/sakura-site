---
title: "together 2.15.0 · JigResource.retrieve_logs adds the named parameter revision"
description: "Comparing the 2.14.0 and 2.15.0 Python distributions reveals a change to JigResource.retrieve_logs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://pypi.org/project/together/2.15.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.14.0 和 2.15.0 两份 Python 发行文件，JigResource.retrieve_logs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.14.0 with 2.15.0

Compare the signature of `together.resources.beta.jig.jig.JigResource.retrieve_logs` in 2.14.0 and 2.15.0. Start with the arguments your application passes by name.

- New named parameters · `revision`, `version`

## Inspect both wheels

The comparison uses `together-2.14.0-py3-none-any.whl` and `together-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-2.14.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.retrieve_logs"
python inspect_ai_wheel.py "together-2.15.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.retrieve_logs"
```

[PyPI · 2.14.0 · 2026-05-12](https://pypi.org/project/together/2.14.0/#files) · [PyPI · 2.15.0 · 2026-05-20](https://pypi.org/project/together/2.15.0/#files)

## A regression check for your project

Take a working 2.14.0 call to `retrieve_logs` and repeat it on 2.15.0 with the same arguments. Then pass `revision` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.15.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`together.resources.beta.jig.jig.JigResource.retrieve_logs` gained `revision` with a default in 2.15.0. I would first replay the call used in 2.14.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `together.resources.beta.jig.jig.JigResource.retrieve_logs`? What test would tell you whether it still controls `revision` after the move from 2.14.0 to 2.15.0?
