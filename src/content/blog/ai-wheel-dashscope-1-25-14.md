---
title: "dashscope 1.25.14 · VideoSynthesis.call adds the named parameter reference_urls"
description: "Comparing the 1.25.13 and 1.25.14 Python distributions reveals a change to VideoSynthesis.call. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-16", "source": "https://pypi.org/project/dashscope/1.25.14/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 1.25.13 和 1.25.14 两份 Python 发行文件，VideoSynthesis.call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.25.13 with 1.25.14

Compare the signature of `dashscope.aigc.video_synthesis.VideoSynthesis.call` in 1.25.13 and 1.25.14. Start with the arguments your application passes by name.

- New named parameters · `reference_urls`, `reference_url`, `media`

## Inspect both wheels

The comparison uses `dashscope-1.25.13-py3-none-any.whl` and `dashscope-1.25.14-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.25.13-py3-none-any.whl" "dashscope.aigc.video_synthesis.VideoSynthesis.call"
python inspect_ai_wheel.py "dashscope-1.25.14-py3-none-any.whl" "dashscope.aigc.video_synthesis.VideoSynthesis.call"
```

[PyPI · 1.25.13 · 2026-03-03](https://pypi.org/project/dashscope/1.25.13/#files) · [PyPI · 1.25.14 · 2026-03-16](https://pypi.org/project/dashscope/1.25.14/#files)

## A regression check for your project

Take a working 1.25.13 call to `call` and repeat it on 1.25.14 with the same arguments. Then pass `reference_urls` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.25.14.

[This month in AI](/ai/month/2026-03/)

## Reflections

`dashscope.aigc.video_synthesis.VideoSynthesis.call` gained `reference_urls` with a default in 1.25.14. I would first replay the call used in 1.25.13, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `dashscope.aigc.video_synthesis.VideoSynthesis.call`? What test would tell you whether it still controls `reference_urls` after the move from 1.25.13 to 1.25.14?
