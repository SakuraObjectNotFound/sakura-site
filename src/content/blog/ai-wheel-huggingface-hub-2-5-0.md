---
title: "huggingface-hub 2.5.0 · HfApi.update_webhook now requires watched"
description: "Can you still hand in a blank here? huggingface-hub 2.4.0 → 2.5.0 adds watched to the parameters without defaults in HfApi.update_webhook."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/huggingface-hub/2.5.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "这格还能交白卷吗？huggingface-hub 2.4.0 → 2.5.0，HfApi.update_webhook 的无默认值形参里多了 watched。"
updatedDate: 2026-12-12
---

## Comparing 2.4.0 with 2.5.0

Compare the signature of `huggingface_hub.hf_api.HfApi.update_webhook` in 2.4.0 and 2.5.0. Start with the arguments your application passes by name.

- New names without a default · `watched`, `domains`

## Inspect both wheels

The comparison uses `huggingface_hub-2.4.0-py3-none-any.whl` and `huggingface_hub-2.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-2.4.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
```

[PyPI · 2.4.0 · 2026-10-29](https://pypi.org/project/huggingface-hub/2.4.0/#files) · [PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files)

## A regression check for your project

Find a call to `update_webhook` in your tests that worked with 2.4.0. Bind its arguments against the 2.5.0 signature. Record where `watched` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would keep one call to `huggingface_hub.hf_api.HfApi.update_webhook` that omits `watched`. The 2.4.0 signature did not require it, but 2.5.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `watched`? What should happen if it reaches `update_webhook` without that value?
