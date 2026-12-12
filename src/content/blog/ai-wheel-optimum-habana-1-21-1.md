---
title: "optimum-habana 1.21.1 · security_patches.gaudi_get_cached_module_file appears in the wheel"
description: "A comparison of optimum-habana 1.21.0 and 1.21.1 locates a change at security_patches.gaudi_get_cached_module_file. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-03", "source": "https://pypi.org/project/optimum-habana/1.21.1/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 optimum-habana 1.21.0 与 1.21.1 的 Python 源文件，本次记录定位到 security_patches.gaudi_get_cached_module_file。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file` in 1.21.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `pretrained_model_name_or_path`, `module_file`

Parameters with no declared default include `pretrained_model_name_or_path`, `module_file`.

## How to check the evidence

The comparison uses `optimum_habana-1.21.0-py3-none-any.whl` and `optimum_habana-1.21.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_habana-1.21.0-py3-none-any.whl" "optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file"
python inspect_ai_wheel.py "optimum_habana-1.21.1-py3-none-any.whl" "optimum.habana.diffusers.security_patches.gaudi_get_cached_module_file"
```

[PyPI · 1.21.0 · 2026-04-16](https://pypi.org/project/optimum-habana/1.21.0/#files) · [PyPI · 1.21.1 · 2026-09-03](https://pypi.org/project/optimum-habana/1.21.1/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `gaudi_get_cached_module_file` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
