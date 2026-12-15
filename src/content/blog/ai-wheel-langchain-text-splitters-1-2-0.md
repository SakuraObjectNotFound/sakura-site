---
title: "langchain-text-splitters 1.2.0 · the Python installation requirement"
description: "Quick quiz. What does python --version say inside the container? In langchain-text-splitters, Requires-Python went from “<4.0.0,>=3.10.0” in 1.1.3 to “<4.0.0,>=3.11.0” in 1.2.0."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://pypi.org/project/langchain-text-splitters/1.2.0/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "安装前的小测验，容器里的 python --version 会答什么？langchain-text-splitters 1.1.3 → 1.2.0，Requires-Python 的声明从「<4.0.0,>=3.10.0」变为「<4.0.0,>=3.11.0」。"
updatedDate: 2026-12-12
---

## Comparing 1.1.3 with 1.2.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.1.3 | `<4.0.0,>=3.10.0` |
| 1.2.0 | `<4.0.0,>=3.11.0` |

## Inspect both wheels

The comparison uses `langchain_text_splitters-1.1.3-py3-none-any.whl` and `langchain_text_splitters-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.3-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_text_splitters-1.2.0-py3-none-any.whl"
```

[PyPI · 1.1.3 · 2026-10-02](https://pypi.org/project/langchain-text-splitters/1.1.3/#files) · [PyPI · 1.2.0 · 2026-11-23](https://pypi.org/project/langchain-text-splitters/1.2.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `langchain-text-splitters 1.1.3` and falls outside the one in 1.2.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `langchain-text-splitters 1.2.0` meet both `<4.0.0,>=3.10.0` and `<4.0.0,>=3.11.0`? Which constraint could block a rollback?
