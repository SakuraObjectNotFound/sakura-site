---
title: "kernels 0.12.3 · deps.validate_dependencies adds the named parameter kernel_module_name"
description: "Compare deps.validate_dependencies in kernels 0.12.2 and 0.12.3. The newer signature names kernel_module_name explicitly. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-03-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-20", "source": "https://pypi.org/project/kernels/0.12.3/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 kernels 0.12.2 升到 0.12.3，kernel_module_name 出现在 deps.validate_dependencies 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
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
