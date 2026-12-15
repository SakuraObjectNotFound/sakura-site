---
title: "torchao 0.17.0 · kernels.triton_fp8_blockwise_act_quant_lhs_kernel 增加显式参数 FP8_MAX"
description: "参数表有了新面孔，看看封装层能不能把它递进去。从 torchao 0.16.0 升到 0.17.0，FP8_MAX 出现在 kernels.triton_fp8_blockwise_act_quant_lhs_kernel 的显式形参里。"
pubDate: 2026-03-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-30", "source": "https://pypi.org/project/torchao/0.17.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.16.0 到 0.17.0 的变化

从 0.16.0 升到 0.17.0 时，先看 `torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `FP8_MAX`
- 新增无默认值项 · `FP8_MAX`

## 对照发行文件

对照对象是 `torchao-0.16.0-py3-none-any.whl` 与 `torchao-0.17.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "torchao-0.16.0-py3-none-any.whl" "torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel"
python inspect_ai_wheel.py "torchao-0.17.0-py3-none-any.whl" "torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel"
```

[PyPI · 0.16.0 · 2026-02-10](https://pypi.org/project/torchao/0.16.0/#files) · [PyPI · 0.17.0 · 2026-03-30](https://pypi.org/project/torchao/0.17.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.16.0 上跑通过的 `triton_fp8_blockwise_act_quant_lhs_kernel` 调用。把原参数按 0.17.0 的签名绑定一次，查清 `FP8_MAX` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在 `torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel` 的测试里保留一次省略 `FP8_MAX` 的调用。0.16.0 的签名没有要求提供它，0.17.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `FP8_MAX`？如果拿不到这个值，调用 `triton_fp8_blockwise_act_quant_lhs_kernel` 的流程应该在哪一步停下来？
