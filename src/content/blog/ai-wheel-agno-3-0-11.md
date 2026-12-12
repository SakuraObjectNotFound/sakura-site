---
title: "agno 3.0.11 · PageFileSystem.tools adds the named parameter transport"
description: "Comparing the 3.0.10 and 3.0.11 Python distributions reveals a change to PageFileSystem.tools. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-23", "source": "https://pypi.org/project/agno/3.0.11/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 3.0.10 和 3.0.11 两份 Python 发行文件，PageFileSystem.tools 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.0.10 with 3.0.11

Compare the signature of `agno.knowledge.page.filesystem.PageFileSystem.tools` in 3.0.10 and 3.0.11. Start with the arguments your application passes by name.

- New named parameters · `transport`, `max_output_bytes`

## Inspect both wheels

The comparison uses `agno-3.0.10-py3-none-any.whl` and `agno-3.0.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-3.0.10-py3-none-any.whl" "agno.knowledge.page.filesystem.PageFileSystem.tools"
python inspect_ai_wheel.py "agno-3.0.11-py3-none-any.whl" "agno.knowledge.page.filesystem.PageFileSystem.tools"
```

[PyPI · 3.0.10 · 2026-09-16](https://pypi.org/project/agno/3.0.10/#files) · [PyPI · 3.0.11 · 2026-09-23](https://pypi.org/project/agno/3.0.11/#files)

## A regression check for your project

Take a working 3.0.10 call to `tools` and repeat it on 3.0.11 with the same arguments. Then pass `transport` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.11.

[This month in AI](/ai/month/2026-09/)

## Reflections

`agno.knowledge.page.filesystem.PageFileSystem.tools` gained `transport` with a default in 3.0.11. I would first replay the call used in 3.0.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agno.knowledge.page.filesystem.PageFileSystem.tools`? What test would tell you whether it still controls `transport` after the move from 3.0.10 to 3.0.11?
