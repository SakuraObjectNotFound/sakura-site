---
title: "gluonts 0.16.3 · numpy in the dependency manifest"
description: "Compare the gluonts manifests for 0.16.2 and 0.16.3 to see how numpy affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/gluonts/0.16.3/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 gluonts 0.16.2 与 0.16.3 的发行元数据，检查 numpy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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
