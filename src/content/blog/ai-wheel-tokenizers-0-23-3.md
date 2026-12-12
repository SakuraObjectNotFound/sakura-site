---
title: "tokenizers 0.23.3 · huggingface-hub in the dependency manifest"
description: "Compare the tokenizers manifests for 0.23.2 and 0.23.3 to see how huggingface-hub affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-09", "source": "https://pypi.org/project/tokenizers/0.23.3/#files", "publisher": "tokenizers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 tokenizers 0.23.2 与 0.23.3 的发行元数据，检查 huggingface-hub 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.23.2 with 0.23.3

Find `huggingface-hub` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.23.2 and 0.23.3. A dependency can also arrive through another package.

| Release | Declaration for huggingface-hub |
|---|---|
| 0.23.2 | `<2.0,>=0.16.4` |
| 0.23.3 | `<3.0,>=0.16.4` |

## Inspect both wheels

The comparison uses `tokenizers-0.23.2-cp310-abi3-win32.whl` and `tokenizers-0.23.3-cp310-abi3-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "tokenizers-0.23.2-cp310-abi3-win32.whl"
python inspect_ai_wheel.py "tokenizers-0.23.3-cp310-abi3-win32.whl"
```

[PyPI · 0.23.2 · 2026-09-03](https://pypi.org/project/tokenizers/0.23.2/#files) · [PyPI · 0.23.3 · 2026-10-09](https://pypi.org/project/tokenizers/0.23.3/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for huggingface-hub beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `huggingface-hub`? What version would the resolver pick after the upgrade?
