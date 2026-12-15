---
title: "dspy 3.1.3 · gepa in the dependency manifest"
description: "In dspy, gepa went from “==0.0.24” in 3.1.2 to “==0.0.26” in 3.1.3. Roll call for dependencies. Which version is sitting in the lockfile?"
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/dspy/3.1.3/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "dspy 3.1.2 → 3.1.3，gepa 的声明从「==0.0.24」变为「==0.0.26」。依赖名单重新点名，锁文件里坐着哪一版？"
updatedDate: 2026-12-12
---

## Comparing 3.1.2 with 3.1.3

Find `gepa` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.1.2 and 3.1.3. A dependency can also arrive through another package.

| Release | Declaration for gepa |
|---|---|
| 3.1.2 | `==0.0.24` |
| 3.1.3 | `==0.0.26` |

## Inspect both wheels

The comparison uses `dspy-3.1.2-py3-none-any.whl` and `dspy-3.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dspy-3.1.2-py3-none-any.whl"
python inspect_ai_wheel.py "dspy-3.1.3-py3-none-any.whl"
```

[PyPI · 3.1.2 · 2026-01-19](https://pypi.org/project/dspy/3.1.2/#files) · [PyPI · 3.1.3 · 2026-02-05](https://pypi.org/project/dspy/3.1.3/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `gepa 0.0.24` as a boundary case. It satisfies the specifier in `dspy 3.1.2` and falls outside the one in 3.1.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `gepa` used with `dspy 3.1.3` meet both `==0.0.24` and `==0.0.26`? Which constraint could block a rollback?
