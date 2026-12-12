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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "peft-0.20.0-py3-none-any.whl" "peft.tuners.unilora.layer.UniLoraLayer.update_layer"
python inspect_ai_wheel.py "peft-0.21.0-py3-none-any.whl" "peft.tuners.unilora.layer.UniLoraLayer.update_layer"
```

[PyPI · 0.20.0 · 2026-07-28](https://pypi.org/project/peft/0.20.0/#files) · [PyPI · 0.21.0 · 2026-09-15](https://pypi.org/project/peft/0.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `config` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `config`？如果拿不到这个值，调用 `update_layer` 的流程应该在哪一步停下来？
