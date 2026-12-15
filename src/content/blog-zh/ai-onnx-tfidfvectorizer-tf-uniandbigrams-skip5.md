---
title: "ONNX TfIdfVectorizer：统计一元组和二元组词频，最多跳过 5 个词元"
description: "输出端只留下一枚超过容差的脚印。ONNX TfIdfVectorizer（opset 9，test_tfidfvectorizer_tf_uniandbigrams_skip5）中，X 展平后下标 6 处的值从 8 改为 9。"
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

## 换一个输入位置

```python
probe("test_tfidfvectorizer_tf_uniandbigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [7] -> [7]
changed = 1
first [0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_uniandbigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_uniandbigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 批次 一元与二元词组 跳过 5 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-batch-uniandbigrams-skip5/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `TfIdfVectorizer` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[5]` 从 `3` 变为 `2`。改索引 0，变化移到了 `[0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_tfidfvectorizer_tf_uniandbigrams_skip5` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[5]` 和 `[0]`？
