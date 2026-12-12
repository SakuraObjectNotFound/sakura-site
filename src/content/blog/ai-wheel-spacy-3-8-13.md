---
title: "spacy 3.8.13 · typer in the dependency manifest"
description: "Compare the spacy manifests for 3.8.11 and 3.8.13 to see how typer affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/spacy/3.8.13/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 spacy 3.8.11 与 3.8.13 的发行元数据，检查 typer 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.8.11 with 3.8.13

Find `typer` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.8.11 and 3.8.13. A dependency can also arrive through another package.

| Release | Declaration for typer |
|---|---|
| 3.8.11 | not listed directly |
| 3.8.13 | `<1.0.0,>=0.3.0` |

## Inspect both wheels

The comparison uses `spacy-3.8.11-cp313-cp313-macosx_11_0_arm64.whl` and `spacy-3.8.13-cp313-cp313-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "spacy-3.8.11-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.13-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 3.8.11 · 2025-11-17](https://pypi.org/project/spacy/3.8.11/#files) · [PyPI · 3.8.13 · 2026-03-23](https://pypi.org/project/spacy/3.8.13/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

`spacy 3.8.13` lists `typer` as a direct dependency. I would check the 3.8.11 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `spacy 3.8.13`, which package in your environment sets the tightest constraint on `typer`? What version would the resolver pick after the upgrade?
