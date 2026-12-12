---
title: "keras-hub 0.32.0 · T5TransformerLayer.call 增加显式参数 self_attention_cache"
description: "对照 keras-hub 的 0.31.1 和 0.32.0 两份 Python 发行文件，T5TransformerLayer.call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/keras-hub/0.32.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.31.1 到 0.32.0 的变化

从 0.31.1 升到 0.32.0 时，先看 `keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `self_attention_cache`, `self_attention_cache_update_index`, `cross_attention_cache`, `cross_attention_cache_update_index`

## 对照发行文件

对照对象是 `keras_hub-0.31.1-py3-none-any.whl` 与 `keras_hub-0.32.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "keras_hub-0.31.1-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
python inspect_ai_wheel.py "keras_hub-0.32.0-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
```

[PyPI · 0.31.1 · 2026-08-22](https://pypi.org/project/keras-hub/0.31.1/#files) · [PyPI · 0.32.0 · 2026-09-18](https://pypi.org/project/keras-hub/0.32.0/#files)

## 在项目里做一次回归测试

保留一条在 0.31.1 下通过的 `call` 调用，原样放到 0.32.0 里跑一遍。再按新签名给 `self_attention_cache` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `self_attention_cache` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.32.0 调用 `call` 时，省略 `self_attention_cache` 会取什么值？你准备拿哪一项结果和 0.31.1 对照？
