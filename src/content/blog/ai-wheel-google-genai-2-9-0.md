---
title: "google-genai 2.9.0 · pydantic in the dependency manifest"
description: "In google-genai, pydantic went from “<3.0.0,>=2.9.0” in 2.8.0 to “<3.0.0,>=2.12.5” in 2.9.0. A direct requirement changed its tune. Ask the lockfile for its side."
pubDate: 2026-06-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-19", "source": "https://pypi.org/project/google-genai/2.9.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "google-genai 2.8.0 → 2.9.0，pydantic 的声明从「<3.0.0,>=2.9.0」变为「<3.0.0,>=2.12.5」。直接依赖改了口风，别忘了问问锁文件。"
updatedDate: 2026-12-12
---

## Comparing 2.8.0 with 2.9.0

Find `pydantic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.8.0 and 2.9.0. A dependency can also arrive through another package.

| Release | Declaration for pydantic |
|---|---|
| 2.8.0 | `<3.0.0,>=2.9.0` |
| 2.9.0 | `<3.0.0,>=2.12.5` |

## Inspect both wheels

The comparison uses `google_genai-2.8.0-py3-none-any.whl` and `google_genai-2.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_genai-2.8.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-2.9.0-py3-none-any.whl"
```

[PyPI · 2.8.0 · 2026-06-03](https://pypi.org/project/google-genai/2.8.0/#files) · [PyPI · 2.9.0 · 2026-06-19](https://pypi.org/project/google-genai/2.9.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `pydantic 2.9.0` as a boundary case. It satisfies the specifier in `google-genai 2.8.0` and falls outside the one in 2.9.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `pydantic` used with `google-genai 2.9.0` meet both `<3.0.0,>=2.9.0` and `<3.0.0,>=2.12.5`? Which constraint could block a rollback?
