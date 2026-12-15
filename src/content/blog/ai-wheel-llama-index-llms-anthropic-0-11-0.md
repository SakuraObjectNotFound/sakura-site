---
title: "llama-index-llms-anthropic 0.11.0 · the Python installation requirement"
description: "Your laptop got in. Does the interpreter in the image make the height check? In llama-index-llms-anthropic, Requires-Python went from “<4.0,>=3.9” in 0.10.11 to “<4.0,>=3.10” in 0.11.0."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/llama-index-llms-anthropic/0.11.0/#files", "publisher": "llama-index-llms-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "开发机装得欢，镜像里的 Python 也够得着门槛吗？llama-index-llms-anthropic 0.10.11 → 0.11.0，Requires-Python 的声明从「<4.0,>=3.9」变为「<4.0,>=3.10」。"
updatedDate: 2026-12-12
---

## Comparing 0.10.11 with 0.11.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.10.11 | `<4.0,>=3.9` |
| 0.11.0 | `<4.0,>=3.10` |

## Inspect both wheels

The comparison uses `llama_index_llms_anthropic-0.10.11-py3-none-any.whl` and `llama_index_llms_anthropic-0.11.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_llms_anthropic-0.10.11-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_llms_anthropic-0.11.0-py3-none-any.whl"
```

[PyPI · 0.10.11 · 2026-03-09](https://pypi.org/project/llama-index-llms-anthropic/0.10.11/#files) · [PyPI · 0.11.0 · 2026-03-12](https://pypi.org/project/llama-index-llms-anthropic/0.11.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `llama-index-llms-anthropic 0.10.11` and falls outside the one in 0.11.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-llms-anthropic 0.11.0` meet both `<4.0,>=3.9` and `<4.0,>=3.10`? Which constraint could block a rollback?
