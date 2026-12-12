---
title: "mistralai 2.9.0 · BetaPrompts.list 增加显式参数 sort_field"
description: "对照 mistralai 的 2.8.0 和 2.9.0 两份 Python 发行文件，BetaPrompts.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/mistralai/2.9.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.8.0 到 2.9.0 的变化

从 2.8.0 升到 2.9.0 时，先看 `mistralai.client.beta_prompts.BetaPrompts.list` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sort_field`, `sort_direction_query_parameter`, `sort_by`, `sort_direction_query_parameter1`

## 对照发行文件

对照对象是 `mistralai-2.8.0-py3-none-any.whl` 与 `mistralai-2.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mistralai-2.8.0-py3-none-any.whl" "mistralai.client.beta_prompts.BetaPrompts.list"
python inspect_ai_wheel.py "mistralai-2.9.0-py3-none-any.whl" "mistralai.client.beta_prompts.BetaPrompts.list"
```

[PyPI · 2.8.0 · 2026-07-28](https://pypi.org/project/mistralai/2.8.0/#files) · [PyPI · 2.9.0 · 2026-08-04](https://pypi.org/project/mistralai/2.9.0/#files)

## 在项目里做一次回归测试

保留一条在 2.8.0 下通过的 `list` 调用，原样放到 2.9.0 里跑一遍。再按新签名给 `sort_field` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`mistralai.client.beta_prompts.BetaPrompts.list` 在 2.9.0 新增了 `sort_field`，并给它留了默认值。我的第一条测试会沿用 2.8.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mistralai.client.beta_prompts.BetaPrompts.list` 的参数？从 2.8.0 升到 2.9.0 后，怎样用一次测试查明 `sort_field` 是否仍由这一层决定？
