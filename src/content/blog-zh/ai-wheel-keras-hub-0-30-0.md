---
title: "keras-hub 0.30.0 · CachedMultiHeadAttention.call 增加显式参数 return_attention_scores"
description: "签名多了位来客，先别急着给它填值。CachedMultiHeadAttention.call 在 keras-hub 0.30.0 明列了 return_attention_scores，0.29.1 的签名没列这一项。"
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://pypi.org/project/keras-hub/0.30.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.29.1 到 0.30.0 的变化

从 0.29.1 升到 0.30.0 时，先看 `keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `return_attention_scores`

## 对照发行文件

对照对象是 `keras_hub-0.29.1-py3-none-any.whl` 与 `keras_hub-0.30.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras_hub-0.29.1-py3-none-any.whl" "keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call"
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call"
```

[PyPI · 0.29.1 · 2026-06-02](https://pypi.org/project/keras-hub/0.29.1/#files) · [PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files)

## 在项目里做一次回归测试

保留一条在 0.29.1 下通过的 `call` 调用，原样放到 0.30.0 里跑一遍。再按新签名给 `return_attention_scores` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call` 在 0.30.0 新增了 `return_attention_scores`，并给它留了默认值。我的第一条测试会沿用 0.29.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.30.0 调用 `call` 时，省略 `return_attention_scores` 会取什么值？你准备拿哪一项结果和 0.29.1 对照？
