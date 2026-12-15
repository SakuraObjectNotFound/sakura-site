---
title: "openinference-semantic-conventions 0.1.43 · the Python installation requirement"
description: "Ask both machines for a version number. Who gets an admission ticket? In openinference-semantic-conventions, Requires-Python went from “<3.15,>=3.10” in 0.1.42 to “<3.16,>=3.10” in 0.1.43."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/openinference-semantic-conventions/0.1.43/#files", "publisher": "openinference-semantic-conventions · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "电脑和服务器各报一个数，看看谁能拿到安装入场券。openinference-semantic-conventions 0.1.42 → 0.1.43，Requires-Python 的声明从「<3.15,>=3.10」变为「<3.16,>=3.10」。"
updatedDate: 2026-12-12
---

## Comparing 0.1.42 with 0.1.43

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.42 | `<3.15,>=3.10` |
| 0.1.43 | `<3.16,>=3.10` |

## Inspect both wheels

The comparison uses `openinference_semantic_conventions-0.1.42-py3-none-any.whl` and `openinference_semantic_conventions-0.1.43-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.42-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.43-py3-none-any.whl"
```

[PyPI · 0.1.42 · 2026-10-23](https://pypi.org/project/openinference-semantic-conventions/0.1.42/#files) · [PyPI · 0.1.43 · 2026-10-29](https://pypi.org/project/openinference-semantic-conventions/0.1.43/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `Python 3.15.0` as a boundary case. It satisfies the specifier in `openinference-semantic-conventions 0.1.43` and falls outside the one in 0.1.42. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `openinference-semantic-conventions 0.1.43` meet both `<3.15,>=3.10` and `<3.16,>=3.10`? Which constraint could block a rollback?
