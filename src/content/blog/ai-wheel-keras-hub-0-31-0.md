---
title: "keras-hub 0.31.0 · KerasHubTokenizer.from_pretrained appears in the wheel"
description: "Still searching the old wheel? Try the other release. keras-hub 0.31.0 defines KerasHubTokenizer.from_pretrained. The same path in 0.30.0 has no matching definition."
pubDate: 2026-08-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-08", "source": "https://pypi.org/project/keras-hub/0.31.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对着旧包找半天？换一份发行文件再试试。keras-hub 0.30.0 → 0.31.0，新版源码里找到了 KerasHubTokenizer.from_pretrained，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.30.0 with 0.31.0

The inspected source contains a definition for `keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained` in 0.31.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `path_or_repo_id`

Parameters with no declared default include `path_or_repo_id`.

## Inspect both wheels

The comparison uses `keras_hub-0.30.0-py3-none-any.whl` and `keras_hub-0.31.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
python inspect_ai_wheel.py "keras_hub-0.31.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
```

[PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files) · [PyPI · 0.31.0 · 2026-08-08](https://pypi.org/project/keras-hub/0.31.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `from_pretrained`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-08/)

## Reflections

The 0.31.0 source contains a synchronous definition for `keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained`. The scan found none at that path in 0.30.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.30.0 and 0.31.0, where should it check whether `from_pretrained` is available?
