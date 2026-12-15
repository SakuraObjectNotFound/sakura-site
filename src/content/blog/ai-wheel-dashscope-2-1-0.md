---
title: "dashscope 2.1.0 · HttpTts.stream adds the named parameter extra_headers"
description: "A new name in the signature. Check the small print before filling it in. Compare HttpTts.stream in dashscope 2.0.4 and 2.1.0. The newer signature names extra_headers explicitly."
pubDate: 2026-11-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-13", "source": "https://pypi.org/project/dashscope/2.1.0/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。从 dashscope 2.0.4 升到 2.1.0，extra_headers 出现在 HttpTts.stream 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.0.4 with 2.1.0

Compare the signature of `dashscope.resources.audio.http_tts.HttpTts.stream` in 2.0.4 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `extra_headers`, `extra_query`, `extra_body`, `max_retries`

## Inspect both wheels

The comparison uses `dashscope-2.0.4-py3-none-any.whl` and `dashscope-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-2.0.4-py3-none-any.whl" "dashscope.resources.audio.http_tts.HttpTts.stream"
python inspect_ai_wheel.py "dashscope-2.1.0-py3-none-any.whl" "dashscope.resources.audio.http_tts.HttpTts.stream"
```

[PyPI · 2.0.4 · 2026-11-06](https://pypi.org/project/dashscope/2.0.4/#files) · [PyPI · 2.1.0 · 2026-11-13](https://pypi.org/project/dashscope/2.1.0/#files)

## A regression check for your project

Take a working 2.0.4 call to `stream` and repeat it on 2.1.0 with the same arguments. Then pass `extra_headers` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`dashscope.resources.audio.http_tts.HttpTts.stream` gained `extra_headers` with a default in 2.1.0. I would first replay the call used in 2.0.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `dashscope.resources.audio.http_tts.HttpTts.stream`? What test would tell you whether it still controls `extra_headers` after the move from 2.0.4 to 2.1.0?
