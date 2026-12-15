---
title: "gluonts 0.16.3 · numpy in the dependency manifest"
description: "In gluonts, numpy went from “<2.2,>=1.16” in 0.16.2 to “<2.5,>=1.16” in 0.16.3. Ask the wheel who’s invited and the lockfile who actually came."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/gluonts/0.16.3/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "gluonts 0.16.2 → 0.16.3，numpy 的声明从「<2.2,>=1.16」变为「<2.5,>=1.16」。这趟升级带谁同行，发行包和锁文件得分开问。"
updatedDate: 2026-12-12
---

## Comparing 0.16.2 with 0.16.3

Find `numpy` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.16.2 and 0.16.3. A dependency can also arrive through another package.

| Release | Declaration for numpy |
|---|---|
| 0.16.2 | `<2.2,>=1.16` |
| 0.16.3 | `<2.5,>=1.16` |

## Inspect both wheels

The comparison uses `gluonts-0.16.2-py3-none-any.whl` and `gluonts-0.16.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "gluonts-0.16.2-py3-none-any.whl"
python inspect_ai_wheel.py "gluonts-0.16.3-py3-none-any.whl"
```

[PyPI · 0.16.2 · 2025-06-27](https://pypi.org/project/gluonts/0.16.2/#files) · [PyPI · 0.16.3 · 2026-06-29](https://pypi.org/project/gluonts/0.16.3/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `numpy 2.2` as a boundary case. It satisfies the specifier in `gluonts 0.16.3` and falls outside the one in 0.16.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `numpy` used with `gluonts 0.16.3` meet both `<2.2,>=1.16` and `<2.5,>=1.16`? Which constraint could block a rollback?
