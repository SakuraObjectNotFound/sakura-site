---
title: "TfIdfVectorizer in ONNX — counting unigrams and bigrams with gaps of up to 5 tokens"
description: "Trace TfIdfVectorizer on fixture test_tfidfvectorizer_tf_uniandbigrams_skip5 at opset 9. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 9 号算子集中观察词项权重向量。固定 test_tfidfvectorizer_tf_uniandbigrams_skip5 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a token can affect several n-gram counts before weighting.

At flat index 6 in `X`, change `8` to `9`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int32` | `[12]` | `1, 1, 3, 3` |

Explicit node attributes are `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 1, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_uniandbigrams_skip5", 6)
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
probe("test_tfidfvectorizer_tf_uniandbigrams_skip5", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [7] -> [7]
changed = 1
first [0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_uniandbigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_uniandbigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TfIdfVectorizer in ONNX — tf batch uniandbigrams skip5](/blog/ai-onnx-tfidfvectorizer-tf-batch-uniandbigrams-skip5/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `TfIdfVectorizer` runs report one change. Editing flat index 6 moves the output at `[5]` from `3` to `2`. Editing 0 changes `[0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_tfidfvectorizer_tf_uniandbigrams_skip5` were swapped, what would a count-only test miss? How would you check both `[5]` and `[0]`?
