---
title: "TfIdfVectorizer in ONNX — batch counts for bigrams with gaps of up to 5 tokens"
description: "Trace TfIdfVectorizer on fixture test_tfidfvectorizer_tf_batch_onlybigrams_skip5 at opset 9. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 9 号算子集中观察词项权重向量。固定 test_tfidfvectorizer_tf_batch_onlybigrams_skip5 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a token can affect several n-gram counts before weighting.

At flat index 6 in `X`, change `8` to `9`. All values in `Y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int32` | `[2, 6]` | `1, 1, 3, 3` |

Explicit node attributes are `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_batch_onlybigrams_skip5", 6)
```

## What changed in the output

```text
X[flat 6]: 8 -> 9
Y: [2, 7] -> [2, 7]
changed = 0
```

## Try a different input position

```python
probe("test_tfidfvectorizer_tf_batch_onlybigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 7] -> [2, 7]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_batch_onlybigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_batch_onlybigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TfIdfVectorizer in ONNX — tf batch onlybigrams skip0](/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip0/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

In `TfIdfVectorizer`, neither the first edit (`8` to `9`) nor the second (`1` to `2`) changed `Y` beyond tolerance. That covers just two changes, at indices 6 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare this run with [`test_tfidfvectorizer_tf_batch_onlybigrams_skip0`](/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip0/). Start with `max_skip_count` (`5` here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

Look at the inputs for `test_tfidfvectorizer_tf_batch_onlybigrams_skip5`. Which value would you change first to make at least one difference visible in `Y`, and why?
