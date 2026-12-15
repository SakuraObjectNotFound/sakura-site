---
title: "openai-agents 0.16.0 · tar_utils.validate_tarfile adds the named parameter allow_external_symlink_targets"
description: "Calling by name? Check your address book. Compare tar_utils.validate_tarfile in openai-agents 0.15.3 and 0.16.0. The newer signature names allow_external_symlink_targets explicitly."
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/openai-agents/0.16.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "按名字传参的朋友，请核对一下通讯录。从 openai-agents 0.15.3 升到 0.16.0，allow_external_symlink_targets 出现在 tar_utils.validate_tarfile 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.15.3 with 0.16.0

Compare the signature of `agents.sandbox.util.tar_utils.validate_tarfile` in 0.15.3 and 0.16.0. Start with the arguments your application passes by name.

- New named parameters · `allow_external_symlink_targets`

## Inspect both wheels

The comparison uses `openai_agents-0.15.3-py3-none-any.whl` and `openai_agents-0.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.15.3-py3-none-any.whl" "agents.sandbox.util.tar_utils.validate_tarfile"
python inspect_ai_wheel.py "openai_agents-0.16.0-py3-none-any.whl" "agents.sandbox.util.tar_utils.validate_tarfile"
```

[PyPI · 0.15.3 · 2026-05-06](https://pypi.org/project/openai-agents/0.15.3/#files) · [PyPI · 0.16.0 · 2026-05-07](https://pypi.org/project/openai-agents/0.16.0/#files)

## A regression check for your project

Take a working 0.15.3 call to `validate_tarfile` and repeat it on 0.16.0 with the same arguments. Then pass `allow_external_symlink_targets` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.16.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`agents.sandbox.util.tar_utils.validate_tarfile` gained `allow_external_symlink_targets` with a default in 0.16.0. I would first replay the call used in 0.15.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `validate_tarfile` use when you omit `allow_external_symlink_targets` in 0.16.0? Which observable result would you compare with 0.15.3?
