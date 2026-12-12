---
title: "keras-hub 0.31.0 · KerasHubTokenizer.from_pretrained appears in the wheel"
description: "A comparison of keras-hub 0.30.0 and 0.31.0 locates a change at KerasHubTokenizer.from_pretrained. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-08", "source": "https://pypi.org/project/keras-hub/0.31.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 keras-hub 0.30.0 与 0.31.0 的 Python 源文件，本次记录定位到 KerasHubTokenizer.from_pretrained。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.30.0 with 0.31.0

The inspected source contains a definition for `keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained` in 0.31.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `path_or_repo_id`

Parameters with no declared default include `path_or_repo_id`.

## Inspect both wheels

The comparison uses `keras_hub-0.30.0-py3-none-any.whl` and `keras_hub-0.31.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
python inspect_ai_wheel.py "keras_hub-0.31.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
```

[PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files) · [PyPI · 0.31.0 · 2026-08-08](https://pypi.org/project/keras-hub/0.31.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `from_pretrained`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would look up references to `from_pretrained` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.30.0 and 0.31.0, where should it check whether `from_pretrained` is available?
