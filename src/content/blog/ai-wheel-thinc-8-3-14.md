---
title: "thinc 8.3.14 · the Python installation requirement"
description: "Your laptop says yes, CI shakes its head. Ask both interpreters for ID. In thinc, Requires-Python went from “<3.15,>=3.10” in 8.3.13 to “<3.16,>=3.10” in 8.3.14."
pubDate: 2026-10-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-25", "source": "https://pypi.org/project/thinc/8.3.14/#files", "publisher": "thinc · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "本地说能装，CI 摇摇头。先让两边的 Python 报个版本。thinc 8.3.13 → 8.3.14，Requires-Python 的声明从「<3.15,>=3.10」变为「<3.16,>=3.10」。"
updatedDate: 2026-12-12
---

## Comparing 8.3.13 with 8.3.14

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 8.3.13 | `<3.15,>=3.10` |
| 8.3.14 | `<3.16,>=3.10` |

## Inspect both wheels

The comparison uses `thinc-8.3.13-cp313-cp313-macosx_11_0_arm64.whl` and `thinc-8.3.14-cp313-cp313-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "thinc-8.3.13-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "thinc-8.3.14-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 8.3.13 · 2026-03-23](https://pypi.org/project/thinc/8.3.13/#files) · [PyPI · 8.3.14 · 2026-10-25](https://pypi.org/project/thinc/8.3.14/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `Python 3.15.0` as a boundary case. It satisfies the specifier in `thinc 8.3.14` and falls outside the one in 8.3.13. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `thinc 8.3.14` meet both `<3.15,>=3.10` and `<3.16,>=3.10`? Which constraint could block a rollback?
