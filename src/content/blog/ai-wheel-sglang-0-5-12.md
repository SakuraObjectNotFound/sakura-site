---
title: "sglang 0.5.12 · wan_repack.load_sharded_safetensors adds the named parameter directory"
description: "Comparing the 0.5.11 and 0.5.12 Python distributions reveals a change to wan_repack.load_sharded_safetensors. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-16", "source": "https://pypi.org/project/sglang/0.5.12/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 sglang 的 0.5.11 和 0.5.12 两份 Python 发行文件，wan_repack.load_sharded_safetensors 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors` shows the following differences.

- New named parameters · `directory`, `pattern`
- Names found only in the earlier definition · `path`
- New names without a default · `directory`, `pattern`
- Names formerly required in the definition · `path`

## How to check the evidence

The comparison uses `sglang-0.5.11-cp312-cp312-manylinux_2_34_aarch64.whl` and `sglang-0.5.12-cp312-cp312-manylinux_2_34_aarch64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sglang-0.5.11-cp312-cp312-manylinux_2_34_aarch64.whl" "sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors"
python inspect_ai_wheel.py "sglang-0.5.12-cp312-cp312-manylinux_2_34_aarch64.whl" "sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors"
```

[PyPI · 0.5.11 · 2026-05-07](https://pypi.org/project/sglang/0.5.11/#files) · [PyPI · 0.5.12 · 2026-05-16](https://pypi.org/project/sglang/0.5.12/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `directory` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
