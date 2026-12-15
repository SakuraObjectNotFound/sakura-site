---
title: "thinc 8.3.12 · confection in the dependency manifest"
description: "Find the seat in your lockfile, then check the new guest list. In thinc, confection went from “<1.1.0,>=0.0.1” in 8.3.11 to “<2.0.0,>=1.1.0” in 8.3.12."
pubDate: 2026-03-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-21", "source": "https://pypi.org/project/thinc/8.3.12/#files", "publisher": "thinc · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "先在锁文件里找座位，再看新版的名单。thinc 8.3.11 → 8.3.12，confection 的声明从「<1.1.0,>=0.0.1」变为「<2.0.0,>=1.1.0」。"
updatedDate: 2026-12-12
---

## Comparing 8.3.11 with 8.3.12

Find `confection` in the lockfile for your deployed application. Compare the pinned version with the declarations for 8.3.11 and 8.3.12. A dependency can also arrive through another package.

| Release | Declaration for confection |
|---|---|
| 8.3.11 | `<1.1.0,>=0.0.1` |
| 8.3.12 | `<2.0.0,>=1.1.0` |

## Inspect both wheels

The comparison uses `thinc-8.3.11-cp313-cp313-macosx_11_0_arm64.whl` and `thinc-8.3.12-cp313-cp313-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "thinc-8.3.11-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "thinc-8.3.12-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 8.3.11 · 2026-03-20](https://pypi.org/project/thinc/8.3.11/#files) · [PyPI · 8.3.12 · 2026-03-21](https://pypi.org/project/thinc/8.3.12/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `confection 0.0.1` as a boundary case. It satisfies the specifier in `thinc 8.3.11` and falls outside the one in 8.3.12. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `confection` used with `thinc 8.3.12` meet both `<1.1.0,>=0.0.1` and `<2.0.0,>=1.1.0`? Which constraint could block a rollback?
