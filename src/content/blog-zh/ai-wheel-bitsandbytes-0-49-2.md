---
title: "bitsandbytes 0.49.2 · kernels_4bit.dequant_fp4_kernel 增加显式参数 num_output_elements"
description: "升级前先认认这位新同事，它有默认值吗？从 bitsandbytes 0.49.1 升到 0.49.2，num_output_elements 出现在 kernels_4bit.dequant_fp4_kernel 的显式形参里。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-16", "source": "https://pypi.org/project/bitsandbytes/0.49.2/#files", "publisher": "bitsandbytes · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.49.1 到 0.49.2 的变化

从 0.49.1 升到 0.49.2 时，先看 `bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `num_output_elements`
- 新增无默认值项 · `num_output_elements`

## 对照发行文件

对照对象是 `bitsandbytes-0.49.1-py3-none-macosx_14_0_arm64.whl` 与 `bitsandbytes-0.49.2-py3-none-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "bitsandbytes-0.49.1-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel"
python inspect_ai_wheel.py "bitsandbytes-0.49.2-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel"
```

[PyPI · 0.49.1 · 2026-01-08](https://pypi.org/project/bitsandbytes/0.49.1/#files) · [PyPI · 0.49.2 · 2026-02-16](https://pypi.org/project/bitsandbytes/0.49.2/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在 `bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel` 的测试里保留一次省略 `num_output_elements` 的调用。0.49.1 的签名没有要求提供它，0.49.2 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `num_output_elements`？如果拿不到这个值，调用 `dequant_fp4_kernel` 的流程应该在哪一步停下来？
