---
title: "peft 0.19.0 · Embedding.update_layer 增加显式参数 config"
description: "对照 peft 的 0.18.1 和 0.19.0 两份 Python 发行文件，Embedding.update_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-14", "source": "https://pypi.org/project/peft/0.19.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.18.1 到 0.19.0 的变化

从 0.18.1 升到 0.19.0 时，先看 `peft.tuners.lora.layer.Embedding.update_layer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `config`
- 旧版单有的形参 · `lora_dropout`, `init_lora_weights`, `use_rslora`, `use_dora`, `lora_bias`, `arrow_config`, `inference_mode`
- 新增无默认值项 · `config`
- 旧版单有的无默认值项 · `lora_dropout`, `init_lora_weights`, `use_rslora`, `use_dora`, `lora_bias`

## 对照发行文件

对照对象是 `peft-0.18.1-py3-none-any.whl` 与 `peft-0.19.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "peft-0.18.1-py3-none-any.whl" "peft.tuners.lora.layer.Embedding.update_layer"
python inspect_ai_wheel.py "peft-0.19.0-py3-none-any.whl" "peft.tuners.lora.layer.Embedding.update_layer"
```

[PyPI · 0.18.1 · 2026-01-09](https://pypi.org/project/peft/0.18.1/#files) · [PyPI · 0.19.0 · 2026-04-14](https://pypi.org/project/peft/0.19.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.18.1 上跑通过的 `update_layer` 调用。把原参数按 0.19.0 的签名绑定一次，查清 `config` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `config` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `config`？如果拿不到这个值，调用 `update_layer` 的流程应该在哪一步停下来？
