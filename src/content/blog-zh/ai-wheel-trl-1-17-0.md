---
title: "trl 1.17.0 · ChunkedLogProbFunction.backward 增加显式参数 _grad_sq"
description: "对照 trl 的 1.16.0 和 1.17.0 两份 Python 发行文件，ChunkedLogProbFunction.backward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/trl/1.17.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.16.0 到 1.17.0 的变化

从 1.16.0 升到 1.17.0 时，先看 `trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `_grad_sq`, `_grad_mean`, `_grad_top1`, `grad_score`
- 新增无默认值项 · `_grad_sq`, `_grad_mean`, `_grad_top1`, `grad_score`

## 对照发行文件

对照对象是 `trl-1.16.0-py3-none-any.whl` 与 `trl-1.17.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-1.16.0-py3-none-any.whl" "trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward"
python inspect_ai_wheel.py "trl-1.17.0-py3-none-any.whl" "trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward"
```

[PyPI · 1.16.0 · 2026-10-15](https://pypi.org/project/trl/1.16.0/#files) · [PyPI · 1.17.0 · 2026-10-29](https://pypi.org/project/trl/1.17.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.16.0 上跑通过的 `backward` 调用。把原参数按 1.17.0 的签名绑定一次，查清 `_grad_sq` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在 `trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward` 的测试里保留一次省略 `_grad_sq` 的调用。1.16.0 的签名没有要求提供它，1.17.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward` 的参数？从 1.16.0 升到 1.17.0 后，怎样用一次测试查明 `_grad_sq` 是否仍由这一层决定？
