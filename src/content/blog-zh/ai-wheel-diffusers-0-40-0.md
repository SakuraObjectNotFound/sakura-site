---
title: "diffusers 0.40.0 · pipeline_loading_utils.load_sub_model 增加显式参数 dtype"
description: "对照 diffusers 的 0.39.0 和 0.40.0 两份 Python 发行文件，pipeline_loading_utils.load_sub_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-20", "source": "https://pypi.org/project/diffusers/0.40.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.39.0 到 0.40.0 的变化

从 0.39.0 升到 0.40.0 时，先看 `diffusers.pipelines.pipeline_loading_utils.load_sub_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `dtype`
- 旧版单有的形参 · `torch_dtype`, `from_flax`
- 新增无默认值项 · `dtype`
- 旧版单有的无默认值项 · `torch_dtype`, `from_flax`

## 对照发行文件

对照对象是 `diffusers-0.39.0-py3-none-any.whl` 与 `diffusers-0.40.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.40.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files) · [PyPI · 0.40.0 · 2026-08-20](https://pypi.org/project/diffusers/0.40.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.39.0 上跑通过的 `load_sub_model` 调用。把原参数按 0.40.0 的签名绑定一次，查清 `dtype` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`diffusers.pipelines.pipeline_loading_utils.load_sub_model` 在 0.40.0 要求提供 `dtype`，而 0.39.0 里的 `torch_dtype` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `diffusers.pipelines.pipeline_loading_utils.load_sub_model` 的参数？从 0.39.0 升到 0.40.0 后，怎样用一次测试查明 `dtype` 是否仍由这一层决定？
