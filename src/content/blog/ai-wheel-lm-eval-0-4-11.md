---
title: "lm-eval 0.4.11 · VLLM_VLM.loglikelihood_rolling adds the named parameter disable_tqdm"
description: "Comparing the 0.4.10 and 0.4.11 Python distributions reveals a change to VLLM_VLM.loglikelihood_rolling. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/lm-eval/0.4.11/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 lm-eval 的 0.4.10 和 0.4.11 两份 Python 发行文件，VLLM_VLM.loglikelihood_rolling 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.10 with 0.4.11

Compare the signature of `lm_eval.models.vllm_vlms.VLLM_VLM.loglikelihood_rolling` in 0.4.10 and 0.4.11. Start with the arguments your application passes by name.

- New named parameters · `disable_tqdm`

## Inspect both wheels

The comparison uses `lm_eval-0.4.10-py3-none-any.whl` and `lm_eval-0.4.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "lm_eval-0.4.10-py3-none-any.whl" "lm_eval.models.vllm_vlms.VLLM_VLM.loglikelihood_rolling"
python inspect_ai_wheel.py "lm_eval-0.4.11-py3-none-any.whl" "lm_eval.models.vllm_vlms.VLLM_VLM.loglikelihood_rolling"
```

[PyPI · 0.4.10 · 2026-01-27](https://pypi.org/project/lm-eval/0.4.10/#files) · [PyPI · 0.4.11 · 2026-02-13](https://pypi.org/project/lm-eval/0.4.11/#files)

## A regression check for your project

Take a working 0.4.10 call to `loglikelihood_rolling` and repeat it on 0.4.11 with the same arguments. Then pass `disable_tqdm` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.4.11.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `disable_tqdm` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `loglikelihood_rolling` use when you omit `disable_tqdm` in 0.4.11? Which observable result would you compare with 0.4.10?
