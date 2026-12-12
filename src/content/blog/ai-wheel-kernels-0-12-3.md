---
title: "kernels 0.12.3 · deps.validate_dependencies adds the named parameter kernel_module_name"
description: "Comparing the 0.12.2 and 0.12.3 Python distributions reveals a change to deps.validate_dependencies. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-20", "source": "https://pypi.org/project/kernels/0.12.3/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.12.2 和 0.12.3 两份 Python 发行文件，deps.validate_dependencies 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.2 with 0.12.3

Compare the signature of `kernels.deps.validate_dependencies` in 0.12.2 and 0.12.3. Start with the arguments your application passes by name.

- New named parameters · `kernel_module_name`
- New names without a default · `kernel_module_name`

## Inspect both wheels

The comparison uses `kernels-0.12.2-py3-none-any.whl` and `kernels-0.12.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.12.2-py3-none-any.whl" "kernels.deps.validate_dependencies"
python inspect_ai_wheel.py "kernels-0.12.3-py3-none-any.whl" "kernels.deps.validate_dependencies"
```

[PyPI · 0.12.2 · 2026-03-04](https://pypi.org/project/kernels/0.12.2/#files) · [PyPI · 0.12.3 · 2026-03-20](https://pypi.org/project/kernels/0.12.3/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would keep one call to `kernels.deps.validate_dependencies` that omits `kernel_module_name`. The 0.12.2 signature did not require it, but 0.12.3 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `kernel_module_name`? What should happen if it reaches `validate_dependencies` without that value?
