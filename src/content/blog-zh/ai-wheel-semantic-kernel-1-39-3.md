---
title: "semantic-kernel 1.39.3 · DaprProcessInfo.to_kernel_process 增加显式参数 allowed_module_prefixes"
description: "从 semantic-kernel 1.39.2 升到 1.39.3，allowed_module_prefixes 出现在 DaprProcessInfo.to_kernel_process 的显式形参里。这个名字终于能在签名里点到了。"
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/semantic-kernel/1.39.3/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.39.2 到 1.39.3 的变化

从 1.39.2 升到 1.39.3 时，先看 `semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allowed_module_prefixes`

## 对照发行文件

对照对象是 `semantic_kernel-1.39.2-py3-none-any.whl` 与 `semantic_kernel-1.39.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.39.2-py3-none-any.whl" "semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process"
python inspect_ai_wheel.py "semantic_kernel-1.39.3-py3-none-any.whl" "semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process"
```

[PyPI · 1.39.2 · 2026-01-19](https://pypi.org/project/semantic-kernel/1.39.2/#files) · [PyPI · 1.39.3 · 2026-02-02](https://pypi.org/project/semantic-kernel/1.39.3/#files)

## 在项目里做一次回归测试

保留一条在 1.39.2 下通过的 `to_kernel_process` 调用，原样放到 1.39.3 里跑一遍。再按新签名给 `allowed_module_prefixes` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`semantic_kernel.processes.dapr_runtime.dapr_process_info.DaprProcessInfo.to_kernel_process` 在 1.39.3 新增了 `allowed_module_prefixes`，并给它留了默认值。我的第一条测试会沿用 1.39.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.39.3 调用 `to_kernel_process` 时，省略 `allowed_module_prefixes` 会取什么值？你准备拿哪一项结果和 1.39.2 对照？
