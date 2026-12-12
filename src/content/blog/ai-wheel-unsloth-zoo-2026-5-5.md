---
title: "unsloth-zoo 2026.5.5 · utils.save_pretrained_merged adds the named parameter repo_id"
description: "Comparing the 2026.5.4 and 2026.5.5 Python distributions reveals a change to utils.save_pretrained_merged. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-31", "source": "https://pypi.org/project/unsloth-zoo/2026.5.5/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.5.4 和 2026.5.5 两份 Python 发行文件，utils.save_pretrained_merged 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2026.5.4 with 2026.5.5

Compare the signature of `unsloth_zoo.mlx.utils.save_pretrained_merged` in 2026.5.4 and 2026.5.5. Start with the arguments your application passes by name.

- New named parameters · `repo_id`, `commit_message`, `commit_description`, `create_pr`, `revision`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.5.4-py3-none-any.whl` and `unsloth_zoo-2026.5.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.5.4-py3-none-any.whl" "unsloth_zoo.mlx.utils.save_pretrained_merged"
python inspect_ai_wheel.py "unsloth_zoo-2026.5.5-py3-none-any.whl" "unsloth_zoo.mlx.utils.save_pretrained_merged"
```

[PyPI · 2026.5.4 · 2026-05-22](https://pypi.org/project/unsloth-zoo/2026.5.4/#files) · [PyPI · 2026.5.5 · 2026-05-31](https://pypi.org/project/unsloth-zoo/2026.5.5/#files)

## A regression check for your project

Take a working 2026.5.4 call to `save_pretrained_merged` and repeat it on 2026.5.5 with the same arguments. Then pass `repo_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.5.5.

[This month in AI](/ai/month/2026-05/)

## Reflections

`unsloth_zoo.mlx.utils.save_pretrained_merged` gained `repo_id` with a default in 2026.5.5. I would first replay the call used in 2026.5.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `unsloth_zoo.mlx.utils.save_pretrained_merged`? What test would tell you whether it still controls `repo_id` after the move from 2026.5.4 to 2026.5.5?
