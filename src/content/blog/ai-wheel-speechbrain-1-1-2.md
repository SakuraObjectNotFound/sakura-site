---
title: "speechbrain 1.1.2 · torch in the dependency manifest"
description: "In speechbrain, torch went from “>=2.1.0” in 1.1.1 to “>=2.7.1” in 1.1.2. Lay both ingredient labels flat and spot the substitution."
pubDate: 2026-10-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-14", "source": "https://pypi.org/project/speechbrain/1.1.2/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "speechbrain 1.1.1 → 1.1.2，torch 的声明从「>=2.1.0」变为「>=2.7.1」。两张配料表摊开，找出那味变了的料。"
updatedDate: 2026-12-12
---

## Comparing 1.1.1 with 1.1.2

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.1 and 1.1.2. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 1.1.1 | `>=2.1.0` |
| 1.1.2 | `>=2.7.1` |

## Inspect both wheels

The comparison uses `speechbrain-1.1.1-py3-none-any.whl` and `speechbrain-1.1.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "speechbrain-1.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "speechbrain-1.1.2-py3-none-any.whl"
```

[PyPI · 1.1.1 · 2026-08-27](https://pypi.org/project/speechbrain/1.1.1/#files) · [PyPI · 1.1.2 · 2026-10-14](https://pypi.org/project/speechbrain/1.1.2/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `torch 2.1.0` as a boundary case. It satisfies the specifier in `speechbrain 1.1.1` and falls outside the one in 1.1.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `torch` used with `speechbrain 1.1.2` meet both `>=2.1.0` and `>=2.7.1`? Which constraint could block a rollback?
