---
title: "ONNX TfIdfVectorizer：批量统计一元组和二元组词频，最多跳过 5 个词元"
description: "输出集体保密，容差之外找不到一条线索。在 ONNX TfIdfVectorizer 的 test_tfidfvectorizer_tf_batch_uniandbigrams_skip5 样例里，X 展平后下标 6 处的值从 8 改为 9，其余输入不动。"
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

## 换一个输入位置

```python
probe("test_tfidfvectorizer_tf_batch_uniandbigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 7] -> [2, 7]
changed = 1
first [0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_batch_uniandbigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_batch_uniandbigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 批次 仅二元词组 跳过 5 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip5/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

每次都重新加载 `TfIdfVectorizer` 的原始输入。改 `X` 的展平索引 6（`8` 到 `9`），`Y` 没有一项变化。改索引 0（`1` 到 `2`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_tfidfvectorizer_tf_batch_uniandbigrams_skip5` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
