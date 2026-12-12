---
title: "deepeval 4.0.6 · Synthesizer.generate_goldens_from_contexts adds the named parameter context_chunk_source_files"
description: "Comparing the 4.0.5 and 4.0.6 Python distributions reveals a change to Synthesizer.generate_goldens_from_contexts. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/deepeval/4.0.6/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 4.0.5 和 4.0.6 两份 Python 发行文件，Synthesizer.generate_goldens_from_contexts 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.0.5 with 4.0.6

Compare the signature of `deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts` in 4.0.5 and 4.0.6. Start with the arguments your application passes by name.

- New named parameters · `context_chunk_source_files`, `target_files_per_context`

## Inspect both wheels

The comparison uses `deepeval-4.0.5-py3-none-any.whl` and `deepeval-4.0.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.0.5-py3-none-any.whl" "deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts"
python inspect_ai_wheel.py "deepeval-4.0.6-py3-none-any.whl" "deepeval.synthesizer.synthesizer.Synthesizer.generate_goldens_from_contexts"
```

[PyPI · 4.0.5 · 2026-05-28](https://pypi.org/project/deepeval/4.0.5/#files) · [PyPI · 4.0.6 · 2026-06-10](https://pypi.org/project/deepeval/4.0.6/#files)

## A regression check for your project

Take a working 4.0.5 call to `generate_goldens_from_contexts` and repeat it on 4.0.6 with the same arguments. Then pass `context_chunk_source_files` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.0.6.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `context_chunk_source_files` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `generate_goldens_from_contexts` use when you omit `context_chunk_source_files` in 4.0.6? Which observable result would you compare with 4.0.5?
