---
title: "llama-index-workflows 2.21.0 · control_loop.replay_ticks_stream adds the named parameter run_id"
description: "Meet the new arrival. Did it bring a default? Compare control_loop.replay_ticks_stream in llama-index-workflows 2.20.0 and 2.21.0. The newer signature names run_id explicitly."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/llama-index-workflows/2.21.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？从 llama-index-workflows 2.20.0 升到 2.21.0，run_id 出现在 control_loop.replay_ticks_stream 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.20.0 with 2.21.0

Compare the signature of `workflows.runtime.control_loop.replay_ticks_stream` in 2.20.0 and 2.21.0. Start with the arguments your application passes by name.

- New named parameters · `run_id`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.20.0-py3-none-any.whl` and `llama_index_workflows-2.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.20.0-py3-none-any.whl" "workflows.runtime.control_loop.replay_ticks_stream"
python inspect_ai_wheel.py "llama_index_workflows-2.21.0-py3-none-any.whl" "workflows.runtime.control_loop.replay_ticks_stream"
```

[PyPI · 2.20.0 · 2026-04-24](https://pypi.org/project/llama-index-workflows/2.20.0/#files) · [PyPI · 2.21.0 · 2026-06-15](https://pypi.org/project/llama-index-workflows/2.21.0/#files)

## A regression check for your project

Take a working 2.20.0 call to `replay_ticks_stream` and repeat it on 2.21.0 with the same arguments. Then pass `run_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.21.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`workflows.runtime.control_loop.replay_ticks_stream` gained `run_id` with a default in 2.21.0. I would first replay the call used in 2.20.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `replay_ticks_stream` use when you omit `run_id` in 2.21.0? Which observable result would you compare with 2.20.0?
