---
title: "xformers 0.0.36 · the Python installation requirement"
description: "Compare the xformers manifests for 0.0.35 and 0.0.36 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-13", "source": "https://pypi.org/project/xformers/0.0.36/#files", "publisher": "xformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 xformers 0.0.35 与 0.0.36 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.0.35 with 0.0.36

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.0.35 | `>=3.9` |
| 0.0.36 | `>=3.10` |

## Inspect both wheels

The comparison uses `xformers-0.0.35-py39-none-win_amd64.whl` and `xformers-0.0.36-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "xformers-0.0.35-py39-none-win_amd64.whl"
python inspect_ai_wheel.py "xformers-0.0.36-py3-none-any.whl"
```

[PyPI · 0.0.35 · 2026-02-20](https://pypi.org/project/xformers/0.0.35/#files) · [PyPI · 0.0.36 · 2026-11-13](https://pypi.org/project/xformers/0.0.36/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `xformers 0.0.35` and falls outside the one in 0.0.36. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `xformers 0.0.36` meet both `>=3.9` and `>=3.10`? Which constraint could block a rollback?
