---
title: "unsloth-zoo 2026.6.7 · lfm2_moe.patch_lfm2_moe appears in the wheel"
description: "Found the name. Now read the signatures on the guest book. unsloth-zoo 2026.6.7 defines lfm2_moe.patch_lfm2_moe. The same path in 2026.6.6 has no matching definition."
pubDate: 2026-06-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-22", "source": "https://pypi.org/project/unsloth-zoo/2026.6.7/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "名字找到了，接着看看签名里写了谁。unsloth-zoo 2026.6.6 → 2026.6.7，新版源码里找到了 lfm2_moe.patch_lfm2_moe，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 2026.6.6 with 2026.6.7

The inspected source contains a definition for `unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe` in 2026.6.7. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.6.6-py3-none-any.whl` and `unsloth_zoo-2026.6.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.6.6-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
python inspect_ai_wheel.py "unsloth_zoo-2026.6.7-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
```

[PyPI · 2026.6.6 · 2026-06-18](https://pypi.org/project/unsloth-zoo/2026.6.6/#files) · [PyPI · 2026.6.7 · 2026-06-22](https://pypi.org/project/unsloth-zoo/2026.6.7/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

The 2026.6.7 source contains a synchronous definition for `unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe`. The scan found none at that path in 2026.6.6. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2026.6.6 and 2026.6.7, where should it check whether `patch_lfm2_moe` is available?
