---
title: "semantic-kernel 1.39.3 · DaprProcessInfo.to_kernel_process adds the named parameter allowed_module_prefixes"
description: "Compare DaprProcessInfo.to_kernel_process in semantic-kernel 1.39.2 and 1.39.3. The newer signature names allowed_module_prefixes explicitly. This name now answers roll call in the signature."
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/semantic-kernel/1.39.3/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 semantic-kernel 1.39.2 升到 1.39.3，allowed_module_prefixes 出现在 DaprProcessInfo.to_kernel_process 的显式形参里。这个名字终于能在签名里点到了。"
updatedDate: 2026-12-12
---

## Comparing 1.39.2 with 1.39.3

Compare the signature of `semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process` in 1.39.2 and 1.39.3. Start with the arguments your application passes by name.

- New named parameters · `allowed_module_prefixes`

## Inspect both wheels

The comparison uses `semantic_kernel-1.39.2-py3-none-any.whl` and `semantic_kernel-1.39.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.39.2-py3-none-any.whl" "semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process"
python inspect_ai_wheel.py "semantic_kernel-1.39.3-py3-none-any.whl" "semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process"
```

[PyPI · 1.39.2 · 2026-01-19](https://pypi.org/project/semantic-kernel/1.39.2/#files) · [PyPI · 1.39.3 · 2026-02-02](https://pypi.org/project/semantic-kernel/1.39.3/#files)

## A regression check for your project

Take a working 1.39.2 call to `to_kernel_process` and repeat it on 1.39.3 with the same arguments. Then pass `allowed_module_prefixes` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.39.3.

[This month in AI](/ai/month/2026-02/)

## Reflections

`semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process` gained `allowed_module_prefixes` with a default in 1.39.3. I would first replay the call used in 1.39.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `to_kernel_process` use when you omit `allowed_module_prefixes` in 1.39.3? Which observable result would you compare with 1.39.2?
