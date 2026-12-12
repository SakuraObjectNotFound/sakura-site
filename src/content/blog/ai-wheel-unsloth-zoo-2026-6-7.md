---
title: "unsloth-zoo 2026.6.7 · lfm2_moe.patch_lfm2_moe appears in the wheel"
description: "A comparison of unsloth-zoo 2026.6.6 and 2026.6.7 locates a change at lfm2_moe.patch_lfm2_moe. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-22", "source": "https://pypi.org/project/unsloth-zoo/2026.6.7/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 unsloth-zoo 2026.6.6 与 2026.6.7 的 Python 源文件，本次记录定位到 lfm2_moe.patch_lfm2_moe。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe` in 2026.6.7. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## How to check the evidence

The comparison uses `unsloth_zoo-2026.6.6-py3-none-any.whl` and `unsloth_zoo-2026.6.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.6.6-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
python inspect_ai_wheel.py "unsloth_zoo-2026.6.7-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
```

[PyPI · 2026.6.6 · 2026-06-18](https://pypi.org/project/unsloth-zoo/2026.6.6/#files) · [PyPI · 2026.6.7 · 2026-06-22](https://pypi.org/project/unsloth-zoo/2026.6.7/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `patch_lfm2_moe` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to lfm2_moe.patch_lfm2_moe before release?
