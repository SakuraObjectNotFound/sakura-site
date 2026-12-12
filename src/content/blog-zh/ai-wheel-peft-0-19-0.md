---
title: "peft 0.19.0 · Embedding.update_layer 增加显式参数 config"
description: "对照 peft 的 0.18.1 和 0.19.0 两份 Python 发行文件，Embedding.update_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-14", "source": "https://pypi.org/project/peft/0.19.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `peft.tuners.lora.layer.Embedding.update_layer` 的定义位置，可以看到这些差异。

- 新增形参 · `config`
- 旧版单有的形参 · `lora_dropout`, `init_lora_weights`, `use_rslora`, `use_dora`, `lora_bias`, `arrow_config`, `inference_mode`
- 新增无默认值项 · `config`
- 旧版单有的无默认值项 · `lora_dropout`, `init_lora_weights`, `use_rslora`, `use_dora`, `lora_bias`

## 如何复核

对照对象是 `peft-0.18.1-py3-none-any.whl` 与 `peft-0.19.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "peft-0.18.1-py3-none-any.whl" "peft.tuners.lora.layer.Embedding.update_layer"
python inspect_ai_wheel.py "peft-0.19.0-py3-none-any.whl" "peft.tuners.lora.layer.Embedding.update_layer"
```

[PyPI · 0.18.1 · 2026-01-09](https://pypi.org/project/peft/0.18.1/#files) · [PyPI · 0.19.0 · 2026-04-14](https://pypi.org/project/peft/0.19.0/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `config` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？
