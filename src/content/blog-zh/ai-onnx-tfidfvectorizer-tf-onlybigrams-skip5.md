---
title: "ONNX TfIdfVectorizer：统计二元组词频，最多跳过 5 个词元"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？在 ONNX TfIdfVectorizer 的 test_tfidfvectorizer_tf_onlybigrams_skip5 样例里，X 展平后下标 6 处的值从 8 改为 9，其余输入不动。"
pubDate: 2026-04-17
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

模型显式指定的属性为 `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_onlybigrams_skip5", 6)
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
probe("test_tfidfvectorizer_tf_onlybigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [7] -> [7]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_onlybigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_onlybigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 仅 二元词组 跳过 0 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-only-bigrams-skip0/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

每次都重新加载 `TfIdfVectorizer` 的原始输入。改 `X` 的展平索引 6（`8` 到 `9`），`Y` 有 1 项变化。改索引 0（`1` 到 `2`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_tfidfvectorizer_tf_only_bigrams_skip0`](/zh/blog/ai-onnx-tfidfvectorizer-tf-only-bigrams-skip0/) 时，我会先核对 `max_skip_count`。本例中这一项为 `5`，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_tfidfvectorizer_tf_onlybigrams_skip5` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
