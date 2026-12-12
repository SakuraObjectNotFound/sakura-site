---
title: "ONNX TfIdfVectorizer：TensorFlow 批次 一元与二元词组 跳过 5 项"
description: "在 ONNX 9 号算子集中观察词项权重向量。固定 test_tfidfvectorizer_tf_batch_uniandbigrams_skip5 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个词元可以在加权之前影响多个 n-gram 的计数。

把输入 `X` 展平后，将索引 6 处的值从 `8` 改为 `9`。输出 `Y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `int32` | `[2, 6]` | `1, 1, 3, 3` |

模型显式指定的属性为 `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 1, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_batch_uniandbigrams_skip5", 6)
```

## 输出结果

```text
X[flat 6]: 8 -> 9
Y: [2, 7] -> [2, 7]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_batch_uniandbigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_batch_uniandbigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 批次 仅二元词组 跳过 5 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip5/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
输入 `X` 的改动在输出 `Y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `Y` 的 14 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
