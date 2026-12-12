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
updatedDate: 2026-12-12
---

## Comparing 0.5.11 with 0.5.12

Compare the signature of `sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors` in 0.5.11 and 0.5.12. Start with the arguments your application passes by name.

- New named parameters · `directory`, `pattern`
- Names found only in the earlier definition · `path`
- New names without a default · `directory`, `pattern`
- Names formerly required in the definition · `path`

## Inspect both wheels

The comparison uses `sglang-0.5.11-cp312-cp312-manylinux_2_34_aarch64.whl` and `sglang-0.5.12-cp312-cp312-manylinux_2_34_aarch64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sglang-0.5.11-cp312-cp312-manylinux_2_34_aarch64.whl" "sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors"
python inspect_ai_wheel.py "sglang-0.5.12-cp312-cp312-manylinux_2_34_aarch64.whl" "sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors"
```

[PyPI · 0.5.11 · 2026-05-07](https://pypi.org/project/sglang/0.5.11/#files) · [PyPI · 0.5.12 · 2026-05-16](https://pypi.org/project/sglang/0.5.12/#files)

## A regression check for your project

Find a call to `load_sharded_safetensors` in your tests that worked with 0.5.11. Bind its arguments against the 0.5.12 signature. Record where `directory` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

`sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors` requires `directory` in 0.5.12. The name `path` from 0.5.11 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors`? What test would tell you whether it still controls `directory` after the move from 0.5.11 to 0.5.12?
