---
title: "crewai 1.15.52 · runtime.load_checkpoint_isolated appears in the wheel"
description: "A comparison of crewai 1.15.51 and 1.15.52 locates a change at runtime.load_checkpoint_isolated. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/crewai/1.15.52/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 crewai 1.15.51 与 1.15.52 的 Python 源文件，本次记录定位到 runtime.load_checkpoint_isolated。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.15.51 with 1.15.52

The inspected source contains a definition for `crewai.state.runtime.load_checkpoint_isolated` in 1.15.52. The corresponding path in the other wheel has no matching definition.

Named parameters: `config`

Parameters with no declared default include `config`.

## Inspect both wheels

The comparison uses `crewai-1.15.51-py3-none-any.whl` and `crewai-1.15.52-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.15.51-py3-none-any.whl" "crewai.state.runtime.load_checkpoint_isolated"
python inspect_ai_wheel.py "crewai-1.15.52-py3-none-any.whl" "crewai.state.runtime.load_checkpoint_isolated"
```

[PyPI · 1.15.51 · 2026-12-08](https://pypi.org/project/crewai/1.15.51/#files) · [PyPI · 1.15.52 · 2026-12-11](https://pypi.org/project/crewai/1.15.52/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load_checkpoint_isolated`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `load_checkpoint_isolated` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.15.51 and 1.15.52, where should it check whether `load_checkpoint_isolated` is available?
