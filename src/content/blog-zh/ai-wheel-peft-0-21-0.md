---
title: "peft 0.21.0 · UniLoraLayer.update_layer 增加显式参数 config"
description: "对照 peft 的 0.20.0 和 0.21.0 两份 Python 发行文件，UniLoraLayer.update_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/peft/0.21.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.20.0 到 0.21.0 的变化

从 0.20.0 升到 0.21.0 时，先看 `peft.tuners.unilora.layer.UniLoraLayer.update_layer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `config`
- 旧版单有的形参 · `r`, `theta_d_length`, `unilora_dropout`
- 新增无默认值项 · `config`
- 旧版单有的无默认值项 · `r`, `theta_d_length`

## 对照发行文件

对照对象是 `peft-0.20.0-py3-none-any.whl` 与 `peft-0.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "peft-0.20.0-py3-none-any.whl" "peft.tuners.unilora.layer.UniLoraLayer.update_layer"
python inspect_ai_wheel.py "peft-0.21.0-py3-none-any.whl" "peft.tuners.unilora.layer.UniLoraLayer.update_layer"
```

[PyPI · 0.20.0 · 2026-07-28](https://pypi.org/project/peft/0.20.0/#files) · [PyPI · 0.21.0 · 2026-09-15](https://pypi.org/project/peft/0.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`peft.tuners.unilora.layer.UniLoraLayer.update_layer` 在 0.21.0 要求提供 `config`，而 0.20.0 里的 `r` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `peft.tuners.unilora.layer.UniLoraLayer.update_layer` 的参数？从 0.20.0 升到 0.21.0 后，怎样用一次测试查明 `config` 是否仍由这一层决定？
