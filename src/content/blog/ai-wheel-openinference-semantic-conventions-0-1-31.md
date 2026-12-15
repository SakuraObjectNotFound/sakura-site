---
title: "openinference-semantic-conventions 0.1.31 · the Python installation requirement"
description: "Your laptop got in. Does the interpreter in the image make the height check? In openinference-semantic-conventions, Requires-Python went from “<3.15,>=3.9” in 0.1.30 to “<3.15,>=3.10” in 0.1.31."
pubDate: 2026-08-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-01", "source": "https://pypi.org/project/openinference-semantic-conventions/0.1.31/#files", "publisher": "openinference-semantic-conventions · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "开发机装得欢，镜像里的 Python 也够得着门槛吗？openinference-semantic-conventions 0.1.30 → 0.1.31，Requires-Python 的声明从「<3.15,>=3.9」变为「<3.15,>=3.10」。"
updatedDate: 2026-12-12
---

## Comparing 0.1.30 with 0.1.31

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.30 | `<3.15,>=3.9` |
| 0.1.31 | `<3.15,>=3.10` |

## Inspect both wheels

The comparison uses `openinference_semantic_conventions-0.1.30-py3-none-any.whl` and `openinference_semantic_conventions-0.1.31-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.30-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.31-py3-none-any.whl"
```

[PyPI · 0.1.30 · 2026-05-22](https://pypi.org/project/openinference-semantic-conventions/0.1.30/#files) · [PyPI · 0.1.31 · 2026-08-01](https://pypi.org/project/openinference-semantic-conventions/0.1.31/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `openinference-semantic-conventions 0.1.30` and falls outside the one in 0.1.31. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `openinference-semantic-conventions 0.1.31` meet both `<3.15,>=3.9` and `<3.15,>=3.10`? Which constraint could block a rollback?
