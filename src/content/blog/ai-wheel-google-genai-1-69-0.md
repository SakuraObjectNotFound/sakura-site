---
title: "google-genai 1.69.0 · google-auth in the dependency manifest"
description: "In google-genai, google-auth went from “<3.0.0,>=2.47.0” in 1.68.0 to “<3.0.0,>=2.48.1” in 1.69.0. A direct requirement changed its tune. Ask the lockfile for its side."
pubDate: 2026-03-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-28", "source": "https://pypi.org/project/google-genai/1.69.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "google-genai 1.68.0 → 1.69.0，google-auth 的声明从「<3.0.0,>=2.47.0」变为「<3.0.0,>=2.48.1」。直接依赖改了口风，别忘了问问锁文件。"
updatedDate: 2026-12-12
---

## Comparing 1.68.0 with 1.69.0

Find `google-auth` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.68.0 and 1.69.0. A dependency can also arrive through another package.

| Release | Declaration for google-auth |
|---|---|
| 1.68.0 | `<3.0.0,>=2.47.0` |
| 1.69.0 | `<3.0.0,>=2.48.1` |

## Inspect both wheels

The comparison uses `google_genai-1.68.0-py3-none-any.whl` and `google_genai-1.69.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_genai-1.68.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-1.69.0-py3-none-any.whl"
```

[PyPI · 1.68.0 · 2026-03-18](https://pypi.org/project/google-genai/1.68.0/#files) · [PyPI · 1.69.0 · 2026-03-28](https://pypi.org/project/google-genai/1.69.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `google-auth 2.47.0` as a boundary case. It satisfies the specifier in `google-genai 1.68.0` and falls outside the one in 1.69.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `google-auth` used with `google-genai 1.69.0` meet both `<3.0.0,>=2.47.0` and `<3.0.0,>=2.48.1`? Which constraint could block a rollback?
