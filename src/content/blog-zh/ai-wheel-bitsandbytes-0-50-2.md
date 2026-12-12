---
title: "bitsandbytes 0.50.2 · kernels_4bit.quantize_fp4_blockwise_kernel 增加显式参数 absmax_elements"
description: "对照 bitsandbytes 的 0.50.1 和 0.50.2 两份 Python 发行文件，kernels_4bit.quantize_fp4_blockwise_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/bitsandbytes/0.50.2/#files", "publisher": "bitsandbytes · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.50.1 到 0.50.2 的变化

从 0.50.1 升到 0.50.2 时，先看 `bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `absmax_elements`
- 新增无默认值项 · `absmax_elements`

## 对照发行文件

对照对象是 `bitsandbytes-0.50.1-py3-none-macosx_14_0_arm64.whl` 与 `bitsandbytes-0.50.2-py3-none-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "bitsandbytes-0.50.1-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel"
python inspect_ai_wheel.py "bitsandbytes-0.50.2-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel"
```

[PyPI · 0.50.1 · 2026-08-13](https://pypi.org/project/bitsandbytes/0.50.1/#files) · [PyPI · 0.50.2 · 2026-08-27](https://pypi.org/project/bitsandbytes/0.50.2/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `absmax_elements` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `absmax_elements`？如果拿不到这个值，调用 `quantize_fp4_blockwise_kernel` 的流程应该在哪一步停下来？
