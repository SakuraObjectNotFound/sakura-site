---
title: "weave 0.52.33 · api.publish adds the named parameter tags"
description: "Comparing the 0.52.31 and 0.52.33 Python distributions reveals a change to api.publish. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/weave/0.52.33/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.31 和 0.52.33 两份 Python 发行文件，api.publish 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.52.31 with 0.52.33

Compare the signature of `weave.trace.api.publish` in 0.52.31 and 0.52.33. Start with the arguments your application passes by name.

- New named parameters · `tags`, `aliases`

## Inspect both wheels

The comparison uses `weave-0.52.31-py3-none-any.whl` and `weave-0.52.33-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.52.31-py3-none-any.whl" "weave.trace.api.publish"
python inspect_ai_wheel.py "weave-0.52.33-py3-none-any.whl" "weave.trace.api.publish"
```

[PyPI · 0.52.31 · 2026-03-10](https://pypi.org/project/weave/0.52.31/#files) · [PyPI · 0.52.33 · 2026-03-12](https://pypi.org/project/weave/0.52.33/#files)

## A regression check for your project

Take a working 0.52.31 call to `publish` and repeat it on 0.52.33 with the same arguments. Then pass `tags` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.52.33.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `tags` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `publish` use when you omit `tags` in 0.52.33? Which observable result would you compare with 0.52.31?
