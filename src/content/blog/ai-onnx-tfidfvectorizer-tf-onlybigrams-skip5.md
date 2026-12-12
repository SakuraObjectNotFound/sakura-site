---
title: "TfIdfVectorizer in ONNX — counting bigrams with gaps of up to 5 tokens"
description: "Trace TfIdfVectorizer on fixture test_tfidfvectorizer_tf_onlybigrams_skip5 at opset 9. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 9 号算子集中观察词项权重向量。固定 test_tfidfvectorizer_tf_onlybigrams_skip5 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a token can affect several n-gram counts before weighting.

At flat index 6 in `X`, change `8` to `9`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int32` | `[12]` | `1, 1, 3, 3` |

Explicit node attributes are `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_onlybigrams_skip5", 6)
```

## What changed in the output

```text
X[flat 6]: 8 -> 9
Y: [7] -> [7]
changed = 1
first [5]: 3 -> 2
```

## Try a different input position

```python
probe("test_tfidfvectorizer_tf_onlybigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [7] -> [7]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_onlybigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_onlybigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TfIdfVectorizer in ONNX — tf only bigrams skip0](/blog/ai-onnx-tfidfvectorizer-tf-only-bigrams-skip0/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `TfIdfVectorizer` fixture. Perturbing `X` at flat index 6 (`8` to `9`) changes one entry in `Y`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_tfidfvectorizer_tf_only_bigrams_skip0`](/blog/ai-onnx-tfidfvectorizer-tf-only-bigrams-skip0/). Start with `max_skip_count` (`5` here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_tfidfvectorizer_tf_onlybigrams_skip5`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
