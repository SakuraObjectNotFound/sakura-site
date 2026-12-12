---
title: "langchain-google-genai 4.1.3 · langchain-core in the dependency manifest"
description: "Compare the langchain-google-genai manifests for 4.1.2 and 4.1.3 to see how langchain-core affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/langchain-google-genai/4.1.3/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-google-genai 4.1.2 与 4.1.3 的发行元数据，检查 langchain-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 4.1.2 with 4.1.3

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.1.2 and 4.1.3. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 4.1.2 | `<2.0.0,>=1.2.2` |
| 4.1.3 | `<2.0.0,>=1.2.5` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.1.2-py3-none-any.whl` and `langchain_google_genai-4.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.1.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.1.3-py3-none-any.whl"
```

[PyPI · 4.1.2 · 2025-12-19](https://pypi.org/project/langchain-google-genai/4.1.2/#files) · [PyPI · 4.1.3 · 2026-01-05](https://pypi.org/project/langchain-google-genai/4.1.3/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `langchain-core 1.2.2` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.1.2` and falls outside the one in 4.1.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-google-genai 4.1.3` meet both `<2.0.0,>=1.2.2` and `<2.0.0,>=1.2.5`? Which constraint could block a rollback?
