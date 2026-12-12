---
title: "langchain-google-genai 4.2.2 · google-genai in the dependency manifest"
description: "Compare the langchain-google-genai manifests for 4.2.1 and 4.2.2 to see how google-genai affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://pypi.org/project/langchain-google-genai/4.2.2/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-google-genai 4.2.1 与 4.2.2 的发行元数据，检查 google-genai 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 4.2.1 with 4.2.2

Find `google-genai` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.2.1 and 4.2.2. A dependency can also arrive through another package.

| Release | Declaration for google-genai |
|---|---|
| 4.2.1 | `<2.0.0,>=1.56.0` |
| 4.2.2 | `<2.0.0,>=1.65.0` |

## Inspect both wheels

The comparison uses `langchain_google_genai-4.2.1-py3-none-any.whl` and `langchain_google_genai-4.2.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.2.2-py3-none-any.whl"
```

[PyPI · 4.2.1 · 2026-02-19](https://pypi.org/project/langchain-google-genai/4.2.1/#files) · [PyPI · 4.2.2 · 2026-04-15](https://pypi.org/project/langchain-google-genai/4.2.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `google-genai 1.56.0` as a boundary case. It satisfies the specifier in `langchain-google-genai 4.2.1` and falls outside the one in 4.2.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `google-genai` used with `langchain-google-genai 4.2.2` meet both `<2.0.0,>=1.56.0` and `<2.0.0,>=1.65.0`? Which constraint could block a rollback?
