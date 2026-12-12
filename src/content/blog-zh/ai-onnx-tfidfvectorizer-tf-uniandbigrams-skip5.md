---
title: "ONNX TfIdfVectorizer：TensorFlow 一元与二元词组 跳过 5 项"
description: "在 ONNX 9 号算子集中观察词项权重向量。固定 test_tfidfvectorizer_tf_uniandbigrams_skip5 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个词元可以在加权之前影响多个 n-gram 的计数。

把输入 `X` 展平后，将索引 6 处的值从 `8` 改为 `9`。输出 `Y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `int32` | `[12]` | `1, 1, 3, 3` |

模型显式指定的属性为 `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 1, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_uniandbigrams_skip5", 6)
```

## 输出结果

```text
X[flat 6]: 8 -> 9
Y: [7] -> [7]
changed = 1
first [5]: 3 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_uniandbigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_uniandbigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 批次 一元与二元词组 跳过 5 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-batch-uniandbigrams-skip5/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `Y` 的 `[5]` 设检查点。该位置从 `3` 变到 `2`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 6 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
