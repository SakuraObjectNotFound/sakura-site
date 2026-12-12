---
title: "ark-sdk-python 2.1.7 · openpyxl in the dependency manifest"
description: "Compare the ark-sdk-python manifests for 2.1.4 and 2.1.7 to see how openpyxl affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/ark-sdk-python/2.1.7/#files", "publisher": "ark-sdk-python · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 ark-sdk-python 2.1.4 与 2.1.7 的发行元数据，检查 openpyxl 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.1.4 with 2.1.7

Find `openpyxl` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.1.4 and 2.1.7. A dependency can also arrive through another package.

| Release | Declaration for openpyxl |
|---|---|
| 2.1.4 | not listed directly |
| 2.1.7 | any version |

## Inspect both wheels

The comparison uses `ark_sdk_python-2.1.4-py3-none-any.whl` and `ark_sdk_python-2.1.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ark_sdk_python-2.1.4-py3-none-any.whl"
python inspect_ai_wheel.py "ark_sdk_python-2.1.7-py3-none-any.whl"
```

[PyPI · 2.1.4 · 2025-11-16](https://pypi.org/project/ark-sdk-python/2.1.4/#files) · [PyPI · 2.1.7 · 2026-10-29](https://pypi.org/project/ark-sdk-python/2.1.7/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for openpyxl beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `openpyxl`? What version would the resolver pick after the upgrade?
