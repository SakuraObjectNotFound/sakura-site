---
title: "keras-hub 0.32.0 · T5TransformerLayer.call 增加显式参数 self_attention_cache"
description: "从 keras-hub 0.31.1 升到 0.32.0，self_attention_cache 出现在 T5TransformerLayer.call 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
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

```shell
python inspect_ai_wheel.py "keras_hub-0.31.1-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
python inspect_ai_wheel.py "keras_hub-0.32.0-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
```

[PyPI · 0.31.1 · 2026-08-22](https://pypi.org/project/keras-hub/0.31.1/#files) · [PyPI · 0.32.0 · 2026-09-18](https://pypi.org/project/keras-hub/0.32.0/#files)

## 在项目里做一次回归测试

保留一条在 0.31.1 下通过的 `call` 调用，原样放到 0.32.0 里跑一遍。再按新签名给 `self_attention_cache` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call` 在 0.32.0 新增了 `self_attention_cache`，并给它留了默认值。我的第一条测试会沿用 0.31.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call` 的参数？从 0.31.1 升到 0.32.0 后，怎样用一次测试查明 `self_attention_cache` 是否仍由这一层决定？
