---
title: "tiktoken 0.13.0 · regex in the dependency manifest"
description: "Compare the tiktoken manifests for 0.12.0 and 0.13.0 to see how regex affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-15", "source": "https://pypi.org/project/tiktoken/0.13.0/#files", "publisher": "tiktoken · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 tiktoken 0.12.0 与 0.13.0 的发行元数据，检查 regex 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.12.0 with 0.13.0

Find `regex` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.12.0 and 0.13.0. A dependency can also arrive through another package.

| Release | Declaration for regex |
|---|---|
| 0.12.0 | `>=2022.1.18` |
| 0.13.0 | any version |

## Inspect both wheels

The comparison uses `tiktoken-0.12.0-cp312-cp312-win_amd64.whl` and `tiktoken-0.13.0-cp313-cp313t-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "tiktoken-0.12.0-cp312-cp312-win_amd64.whl"
python inspect_ai_wheel.py "tiktoken-0.13.0-cp313-cp313t-win_amd64.whl"
```

[PyPI · 0.12.0 · 2025-10-06](https://pypi.org/project/tiktoken/0.12.0/#files) · [PyPI · 0.13.0 · 2026-05-15](https://pypi.org/project/tiktoken/0.13.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for regex beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `regex`? What version would the resolver pick after the upgrade?
