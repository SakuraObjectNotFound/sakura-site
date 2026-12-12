---
title: "arize-phoenix-client 2.13.0 · config.get_base_url adds the named parameter credential_source"
description: "Comparing the 2.12.0 and 2.13.0 Python distributions reveals a change to config.get_base_url. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-12", "source": "https://pypi.org/project/arize-phoenix-client/2.13.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 2.12.0 和 2.13.0 两份 Python 发行文件，config.get_base_url 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.12.0 with 2.13.0

Compare the signature of `phoenix.client.utils.config.get_base_url` in 2.12.0 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `credential_source`

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.12.0-py3-none-any.whl` and `arize_phoenix_client-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.12.0-py3-none-any.whl" "phoenix.client.utils.config.get_base_url"
python inspect_ai_wheel.py "arize_phoenix_client-2.13.0-py3-none-any.whl" "phoenix.client.utils.config.get_base_url"
```

[PyPI · 2.12.0 · 2026-07-03](https://pypi.org/project/arize-phoenix-client/2.12.0/#files) · [PyPI · 2.13.0 · 2026-07-12](https://pypi.org/project/arize-phoenix-client/2.13.0/#files)

## A regression check for your project

Take a working 2.12.0 call to `get_base_url` and repeat it on 2.13.0 with the same arguments. Then pass `credential_source` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.13.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `credential_source` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_base_url` use when you omit `credential_source` in 2.13.0? Which observable result would you compare with 2.12.0?
