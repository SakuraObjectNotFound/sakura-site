---
title: "dashscope 1.25.19 · AgenticRL.list appears in the wheel"
description: "A new face. Read its introduction in the source. dashscope 1.25.19 defines AgenticRL.list. The same path in 1.25.18 has no matching definition."
pubDate: 2026-05-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-25", "source": "https://pypi.org/project/dashscope/1.25.19/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "多了一位新面孔，先看看它在源码里怎么自我介绍。dashscope 1.25.18 → 1.25.19，新版源码里找到了 AgenticRL.list，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.25.18 with 1.25.19

The inspected source contains a definition for `dashscope.finetune.agentic_rl.AgenticRL.list` in 1.25.19. The corresponding path in the other wheel has no matching definition.

Named parameters: `page_no`, `page_size`, `api_key`, `workspace`

## Inspect both wheels

The comparison uses `dashscope-1.25.18-py3-none-any.whl` and `dashscope-1.25.19-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.25.18-py3-none-any.whl" "dashscope.finetune.agentic_rl.AgenticRL.list"
python inspect_ai_wheel.py "dashscope-1.25.19-py3-none-any.whl" "dashscope.finetune.agentic_rl.AgenticRL.list"
```

[PyPI · 1.25.18 · 2026-05-13](https://pypi.org/project/dashscope/1.25.18/#files) · [PyPI · 1.25.19 · 2026-05-25](https://pypi.org/project/dashscope/1.25.19/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 1.25.19 source contains a synchronous definition for `dashscope.finetune.agentic_rl.AgenticRL.list`. The scan found none at that path in 1.25.18. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.25.18 and 1.25.19, where should it check whether `list` is available?
