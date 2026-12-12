---
title: "cohere 6.0.0 · FinetuningClient.update_finetuned_model 移除显式参数 status"
description: "对照 cohere 的 5.21.1 和 6.0.0 两份 Python 发行文件，FinetuningClient.update_finetuned_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/cohere/6.0.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.21.1 到 6.0.0 的变化

从 5.21.1 升到 6.0.0 时，先看 `cohere.finetuning.client.FinetuningClient.update_finetuned_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `status`

## 对照发行文件

对照对象是 `cohere-5.21.1-py3-none-any.whl` 与 `cohere-6.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "cohere-5.21.1-py3-none-any.whl" "cohere.finetuning.client.FinetuningClient.update_finetuned_model"
python inspect_ai_wheel.py "cohere-6.0.0-py3-none-any.whl" "cohere.finetuning.client.FinetuningClient.update_finetuned_model"
```

[PyPI · 5.21.1 · 2026-03-26](https://pypi.org/project/cohere/5.21.1/#files) · [PyPI · 6.0.0 · 2026-04-08](https://pypi.org/project/cohere/6.0.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `status`，挑一个具体的值，沿着封装层追到 `update_finetuned_model`。在 5.21.1 和 6.0.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

升级到 `cohere 6.0.0` 时，我会先在配置字典里找 `status`。`cohere.finetuning.client.FinetuningClient.update_finetuned_model` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 6.0.0 里重放一次 `update_finetuned_model` 调用，参数 `status` 最终去了哪里？把外层封装也一起查一遍。
