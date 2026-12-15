---
title: "ONNX TfIdfVectorizer：统计二元组词频，一元组词表为空"
description: "在 ONNX TfIdfVectorizer 的 test_tfidfvectorizer_tf_onlybigrams_levelempty 样例里，X 展平后下标 6 处的值从 8 改为 9，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
pubDate: 2026-11-18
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

模型显式指定的属性为 `{"max_gram_length": 2, "max_skip_count": 0, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 0], "ngram_indexes": [0, 1, 2], "pool_int64s": [5, 6, 7, 8, 6, 7]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_onlybigrams_levelempty", 6)
```

## 输出结果

```text
X[flat 6]: 8 -> 9
Y: [3] -> [3]
changed = 1
first [1]: 1 -> 0
```

## 换一个输入位置

```python
probe("test_tfidfvectorizer_tf_onlybigrams_levelempty", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_onlybigrams_levelempty](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_onlybigrams_levelempty)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TfIdfVectorizer：TensorFlow 一元与二元词组 跳过 5 项](/zh/blog/ai-onnx-tfidfvectorizer-tf-uniandbigrams-skip5/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `TfIdfVectorizer` 的原始输入。改 `X` 的展平索引 6（`8` 到 `9`），`Y` 有 1 项变化。改索引 0（`1` 到 `2`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_tfidfvectorizer_tf_onlybigrams_skip5`](/zh/blog/ai-onnx-tfidfvectorizer-tf-onlybigrams-skip5/) 时，我会先核对 `max_skip_count`。本例中这一项为 `0`，对照例中为 `5`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_tfidfvectorizer_tf_onlybigrams_levelempty` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
