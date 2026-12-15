---
title: "spacy 3.8.17 · the Python installation requirement"
description: "Quick quiz. What does python --version say inside the container? In spacy, Requires-Python went from “<3.15,>=3.9” in 3.8.16 to “<3.16,>=3.9” in 3.8.17."
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://pypi.org/project/spacy/3.8.17/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "安装前的小测验，容器里的 python --version 会答什么？spacy 3.8.16 → 3.8.17，Requires-Python 的声明从「<3.15,>=3.9」变为「<3.16,>=3.9」。"
updatedDate: 2026-12-12
---

## Comparing 3.8.16 with 3.8.17

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 3.8.16 | `<3.15,>=3.9` |
| 3.8.17 | `<3.16,>=3.9` |

## Inspect both wheels

The comparison uses `spacy-3.8.16-cp312-cp312-macosx_11_0_arm64.whl` and `spacy-3.8.17-cp312-cp312-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "spacy-3.8.16-cp312-cp312-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.17-cp312-cp312-macosx_11_0_arm64.whl"
```

[PyPI · 3.8.16 · 2026-08-24](https://pypi.org/project/spacy/3.8.16/#files) · [PyPI · 3.8.17 · 2026-10-26](https://pypi.org/project/spacy/3.8.17/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `Python 3.15.0` as a boundary case. It satisfies the specifier in `spacy 3.8.17` and falls outside the one in 3.8.16. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `spacy 3.8.17` meet both `<3.15,>=3.9` and `<3.16,>=3.9`? Which constraint could block a rollback?
