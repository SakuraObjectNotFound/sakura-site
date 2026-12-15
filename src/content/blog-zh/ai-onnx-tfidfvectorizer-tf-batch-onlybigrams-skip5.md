---
title: "ONNX TfIdfVectorizer：批量统计二元组词频，最多跳过 5 个词元"
description: "这回输出很沉得住气，没一个位置超出容差。ONNX TfIdfVectorizer（opset 9，test_tfidfvectorizer_tf_batch_onlybigrams_skip5）中，X 展平后下标 6 处的值从 8 改为 9。"
pubDate: 2026-06-10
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

模型显式指定的属性为 `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_batch_onlybigrams_skip5", 6)
```

## 输出结果

```text
X[flat 6]: 8 -> 9
Y: [2, 7] -> [2, 7]
changed = 0
```

## 换一个输入位置

```python
probe("test_tfidfvectorizer_tf_batch_onlybigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 7] -> [2, 7]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_batch_onlybigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_batch_onlybigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 批次 仅二元词组 跳过 0 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip0/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `TfIdfVectorizer` 中，一次把 `8` 改成 `9`，另一次把 `1` 改成 `2`，`Y` 都没有出现超出容差的差异。样本只覆盖了索引 6 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

对照 [`test_tfidfvectorizer_tf_batch_onlybigrams_skip0`](/zh/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip0/) 时，我会先核对 `max_skip_count`。本例中这一项为 `5`，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

读一遍 `test_tfidfvectorizer_tf_batch_onlybigrams_skip5` 的输入表。想让 `Y` 至少有一处可见变化，你会先改哪个值？为什么？
