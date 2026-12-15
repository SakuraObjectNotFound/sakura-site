---
title: "llama-index-llms-google-genai 0.12.0 · the Python installation requirement"
description: "In llama-index-llms-google-genai, Requires-Python went from “<4.0,>=3.10” in 0.11.3 to “<4.0,>=3.11” in 0.12.0. Your laptop says yes, CI shakes its head. Ask both interpreters for ID."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/llama-index-llms-google-genai/0.12.0/#files", "publisher": "llama-index-llms-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "llama-index-llms-google-genai 0.11.3 → 0.12.0，Requires-Python 的声明从「<4.0,>=3.10」变为「<4.0,>=3.11」。本地说能装，CI 摇摇头。先让两边的 Python 报个版本。"
updatedDate: 2026-12-12
---

## Comparing 0.11.3 with 0.12.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.11.3 | `<4.0,>=3.10` |
| 0.12.0 | `<4.0,>=3.11` |

## Inspect both wheels

The comparison uses `llama_index_llms_google_genai-0.11.3-py3-none-any.whl` and `llama_index_llms_google_genai-0.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.3-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.12.0-py3-none-any.whl"
```

[PyPI · 0.11.3 · 2026-10-14](https://pypi.org/project/llama-index-llms-google-genai/0.11.3/#files) · [PyPI · 0.12.0 · 2026-11-14](https://pypi.org/project/llama-index-llms-google-genai/0.12.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `llama-index-llms-google-genai 0.11.3` and falls outside the one in 0.12.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-llms-google-genai 0.12.0` meet both `<4.0,>=3.10` and `<4.0,>=3.11`? Which constraint could block a rollback?
