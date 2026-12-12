---
title: "xformers 0.0.35 · torch in the dependency manifest"
description: "Compare the xformers manifests for 0.0.33 and 0.0.35 to see how torch affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/xformers/0.0.35/#files", "publisher": "xformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 xformers 0.0.33 与 0.0.35 的发行元数据，检查 torch 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.0.33 with 0.0.35

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.0.33 and 0.0.35. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.0.33 | `==2.9.0` |
| 0.0.35 | `>=2.10` |

## Inspect both wheels

The comparison uses `xformers-0.0.33-cp39-abi3-win_amd64.whl` and `xformers-0.0.35-py39-none-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "xformers-0.0.33-cp39-abi3-win_amd64.whl"
python inspect_ai_wheel.py "xformers-0.0.35-py39-none-win_amd64.whl"
```

[PyPI · 0.0.33 · 2025-11-12](https://pypi.org/project/xformers/0.0.33/#files) · [PyPI · 0.0.35 · 2026-02-20](https://pypi.org/project/xformers/0.0.35/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would place the project lock entry for torch beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `torch`? What version would the resolver pick after the upgrade?
