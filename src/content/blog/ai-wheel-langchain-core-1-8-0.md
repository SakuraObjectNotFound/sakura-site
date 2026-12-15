---
title: "langchain-core 1.8.0 · the Python installation requirement"
description: "In langchain-core, Requires-Python went from “<4.0.0,>=3.10.0” in 1.7.7 to “<4.0.0,>=3.11.0” in 1.8.0. Ask both machines for a version number. Who gets an admission ticket?"
pubDate: 2026-11-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-11", "source": "https://pypi.org/project/langchain-core/1.8.0/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-core 1.7.7 → 1.8.0，Requires-Python 的声明从「<4.0.0,>=3.10.0」变为「<4.0.0,>=3.11.0」。电脑和服务器各报一个数，看看谁能拿到安装入场券。"
updatedDate: 2026-12-12
---

## Comparing 1.7.7 with 1.8.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.7.7 | `<4.0.0,>=3.10.0` |
| 1.8.0 | `<4.0.0,>=3.11.0` |

## Inspect both wheels

The comparison uses `langchain_core-1.7.7-py3-none-any.whl` and `langchain_core-1.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-1.7.7-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_core-1.8.0-py3-none-any.whl"
```

[PyPI · 1.7.7 · 2026-11-10](https://pypi.org/project/langchain-core/1.7.7/#files) · [PyPI · 1.8.0 · 2026-11-11](https://pypi.org/project/langchain-core/1.8.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `langchain-core 1.7.7` and falls outside the one in 1.8.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `langchain-core 1.8.0` meet both `<4.0.0,>=3.10.0` and `<4.0.0,>=3.11.0`? Which constraint could block a rollback?
