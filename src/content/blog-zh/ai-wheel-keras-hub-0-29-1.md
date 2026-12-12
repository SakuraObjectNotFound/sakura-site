---
title: "keras-hub 0.29.1 · Gemma4CausalLM.generate 增加显式参数 assistant_model"
description: "对照 keras-hub 的 0.29.0 和 0.29.1 两份 Python 发行文件，Gemma4CausalLM.generate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/keras-hub/0.29.1/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.29.0 到 0.29.1 的变化

从 0.29.0 升到 0.29.1 时，先看 `keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `assistant_model`

## 对照发行文件

对照对象是 `keras_hub-0.29.0-py3-none-any.whl` 与 `keras_hub-0.29.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras_hub-0.29.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate"
python inspect_ai_wheel.py "keras_hub-0.29.1-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate"
```

[PyPI · 0.29.0 · 2026-05-05](https://pypi.org/project/keras-hub/0.29.0/#files) · [PyPI · 0.29.1 · 2026-06-02](https://pypi.org/project/keras-hub/0.29.1/#files)

## 在项目里做一次回归测试

保留一条在 0.29.0 下通过的 `generate` 调用，原样放到 0.29.1 里跑一遍。再按新签名给 `assistant_model` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate` 在 0.29.1 新增了 `assistant_model`，并给它留了默认值。我的第一条测试会沿用 0.29.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.29.1 调用 `generate` 时，省略 `assistant_model` 会取什么值？你准备拿哪一项结果和 0.29.0 对照？
