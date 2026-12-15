---
title: "keras-hub 0.34.0 · byte_pair_tokenizer.split_strings_for_bpe 增加显式参数 split_pattern_1"
description: "给参数表拍张前后对比照，这个名字很抢镜。byte_pair_tokenizer.split_strings_for_bpe 在 keras-hub 0.34.0 明列了 split_pattern_1，0.33.0 的签名没列这一项。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/keras-hub/0.34.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.33.0 到 0.34.0 的变化

从 0.33.0 升到 0.34.0 时，先看 `keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `split_pattern_1`

## 对照发行文件

对照对象是 `keras_hub-0.33.0-py3-none-any.whl` 与 `keras_hub-0.34.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras_hub-0.33.0-py3-none-any.whl" "keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe"
python inspect_ai_wheel.py "keras_hub-0.34.0-py3-none-any.whl" "keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe"
```

[PyPI · 0.33.0 · 2026-11-03](https://pypi.org/project/keras-hub/0.33.0/#files) · [PyPI · 0.34.0 · 2026-12-04](https://pypi.org/project/keras-hub/0.34.0/#files)

## 在项目里做一次回归测试

保留一条在 0.33.0 下通过的 `split_strings_for_bpe` 调用，原样放到 0.34.0 里跑一遍。再按新签名给 `split_pattern_1` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe` 在 0.34.0 新增了 `split_pattern_1`，并给它留了默认值。我的第一条测试会沿用 0.33.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.34.0 调用 `split_strings_for_bpe` 时，省略 `split_pattern_1` 会取什么值？你准备拿哪一项结果和 0.33.0 对照？
