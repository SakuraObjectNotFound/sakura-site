---
title: "spacy 3.8.21 · thinc in the dependency manifest"
description: "Ask the wheel who’s invited and the lockfile who actually came. In spacy, thinc went from “<8.4.0,>=8.3.12” in 3.8.18 to “!=9.*,<10.1.0,>=8.3.12” in 3.8.21."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/spacy/3.8.21/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这趟升级带谁同行，发行包和锁文件得分开问。spacy 3.8.18 → 3.8.21，thinc 的声明从「<8.4.0,>=8.3.12」变为「!=9.*,<10.1.0,>=8.3.12」。"
updatedDate: 2026-12-12
---

## Comparing 3.8.18 with 3.8.21

Find `thinc` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.8.18 and 3.8.21. A dependency can also arrive through another package.

| Release | Declaration for thinc |
|---|---|
| 3.8.18 | `<8.4.0,>=8.3.12` |
| 3.8.21 | `!=9.*,<10.1.0,>=8.3.12` |

## Inspect both wheels

The comparison uses `spacy-3.8.18-cp312-cp312-macosx_11_0_arm64.whl` and `spacy-3.8.21-cp313-cp313-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "spacy-3.8.18-cp312-cp312-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.21-cp313-cp313-win_arm64.whl"
```

[PyPI · 3.8.18 · 2026-10-26](https://pypi.org/project/spacy/3.8.18/#files) · [PyPI · 3.8.21 · 2026-12-09](https://pypi.org/project/spacy/3.8.21/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `thinc 8.4.0` as a boundary case. It satisfies the specifier in `spacy 3.8.21` and falls outside the one in 3.8.18. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `thinc` used with `spacy 3.8.21` meet both `<8.4.0,>=8.3.12` and `!=9.*,<10.1.0,>=8.3.12`? Which constraint could block a rollback?
