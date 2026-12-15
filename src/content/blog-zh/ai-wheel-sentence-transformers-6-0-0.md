---
title: "sentence-transformers 6.0.0 · SparseTripletEvaluator.embed_inputs 增加显式参数 encode_fn_name"
description: "参数表有了新面孔，看看封装层能不能把它递进去。从 sentence-transformers 5.7.0 升到 6.0.0，encode_fn_name 出现在 SparseTripletEvaluator.embed_inputs 的显式形参里。"
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/sentence-transformers/6.0.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.7.0 到 6.0.0 的变化

从 5.7.0 升到 6.0.0 时，先看 `sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `encode_fn_name`

## 对照发行文件

对照对象是 `sentence_transformers-5.7.0-py3-none-any.whl` 与 `sentence_transformers-6.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.7.0-py3-none-any.whl" "sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs"
python inspect_ai_wheel.py "sentence_transformers-6.0.0-py3-none-any.whl" "sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs"
```

[PyPI · 5.7.0 · 2026-08-06](https://pypi.org/project/sentence-transformers/5.7.0/#files) · [PyPI · 6.0.0 · 2026-08-18](https://pypi.org/project/sentence-transformers/6.0.0/#files)

## 在项目里做一次回归测试

保留一条在 5.7.0 下通过的 `embed_inputs` 调用，原样放到 6.0.0 里跑一遍。再按新签名给 `encode_fn_name` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs` 在 6.0.0 新增了 `encode_fn_name`，并给它留了默认值。我的第一条测试会沿用 5.7.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 6.0.0 调用 `embed_inputs` 时，省略 `encode_fn_name` 会取什么值？你准备拿哪一项结果和 5.7.0 对照？
