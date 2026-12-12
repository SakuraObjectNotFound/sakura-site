---
title: "mistralai 2.10.1 · Evaluations.create_pipeline_config 增加显式参数 definitions"
description: "对照 mistralai 的 2.10.0 和 2.10.1 两份 Python 发行文件，Evaluations.create_pipeline_config 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/mistralai/2.10.1/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.10.0 到 2.10.1 的变化

从 2.10.0 升到 2.10.1 时，先看 `mistralai.client.evaluations.Evaluations.create_pipeline_config` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `definitions`
- 旧版单有的形参 · `definition`, `slug`, `group`
- 新增无默认值项 · `definitions`
- 旧版单有的无默认值项 · `definition`

## 对照发行文件

对照对象是 `mistralai-2.10.0-py3-none-any.whl` 与 `mistralai-2.10.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mistralai-2.10.0-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
python inspect_ai_wheel.py "mistralai-2.10.1-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
```

[PyPI · 2.10.0 · 2026-09-09](https://pypi.org/project/mistralai/2.10.0/#files) · [PyPI · 2.10.1 · 2026-09-15](https://pypi.org/project/mistralai/2.10.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.10.0 上跑通过的 `create_pipeline_config` 调用。把原参数按 2.10.1 的签名绑定一次，查清 `definitions` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`mistralai.client.evaluations.Evaluations.create_pipeline_config` 在 2.10.1 要求提供 `definitions`，而 2.10.0 里的 `definition` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `mistralai.client.evaluations.Evaluations.create_pipeline_config` 的参数？从 2.10.0 升到 2.10.1 后，怎样用一次测试查明 `definitions` 是否仍由这一层决定？
