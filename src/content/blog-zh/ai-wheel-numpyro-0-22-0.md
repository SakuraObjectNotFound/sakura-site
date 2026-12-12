---
title: "numpyro 0.22.0 · HMC.postprocess_fn 增加显式参数 model_args"
description: "对照 numpyro 的 0.21.0 和 0.22.0 两份 Python 发行文件，HMC.postprocess_fn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/numpyro/0.22.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.21.0 到 0.22.0 的变化

从 0.21.0 升到 0.22.0 时，先看 `numpyro.infer.hmc.HMC.postprocess_fn` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model_args`, `model_kwargs`
- 旧版单有的形参 · `args`, `kwargs`
- 新增无默认值项 · `model_args`, `model_kwargs`
- 旧版单有的无默认值项 · `args`, `kwargs`

## 对照发行文件

对照对象是 `numpyro-0.21.0-py3-none-any.whl` 与 `numpyro-0.22.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "numpyro-0.21.0-py3-none-any.whl" "numpyro.infer.hmc.HMC.postprocess_fn"
python inspect_ai_wheel.py "numpyro-0.22.0-py3-none-any.whl" "numpyro.infer.hmc.HMC.postprocess_fn"
```

[PyPI · 0.21.0 · 2026-05-02](https://pypi.org/project/numpyro/0.21.0/#files) · [PyPI · 0.22.0 · 2026-09-18](https://pypi.org/project/numpyro/0.22.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`numpyro.infer.hmc.HMC.postprocess_fn` 在 0.22.0 要求提供 `model_args`，而 0.21.0 里的 `args` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `numpyro.infer.hmc.HMC.postprocess_fn` 的参数？从 0.21.0 升到 0.22.0 后，怎样用一次测试查明 `model_args` 是否仍由这一层决定？
