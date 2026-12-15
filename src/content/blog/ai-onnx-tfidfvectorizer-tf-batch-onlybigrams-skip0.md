---
title: "TfIdfVectorizer in ONNX — batch counts for bigrams with no gaps"
description: "In test_tfidfvectorizer_tf_batch_onlybigrams_skip0 (opset 9), flat index 6 of X goes from 8 to 9. We have a witness to the edit, but no output difference beyond tolerance."
pubDate: 2026-05-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX TfIdfVectorizer（opset 9，test_tfidfvectorizer_tf_batch_onlybigrams_skip0）中，X 展平后下标 6 处的值从 8 改为 9。改动有凭有据，输出却没露出超过容差的破绽。"
---

Changing a token can affect several n-gram counts before weighting.

At flat index 6 in `X`, change `8` to `9`. All values in `Y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int32` | `[2, 6]` | `1, 1, 3, 3` |

Explicit node attributes are `{"max_gram_length": 2, "max_skip_count": 0, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_batch_onlybigrams_skip0", 6)
```

## What changed in the output

```text
X[flat 6]: 8 -> 9
Y: [2, 7] -> [2, 7]
changed = 0
```

## Try a different input position

```python
probe("test_tfidfvectorizer_tf_batch_onlybigrams_skip0", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 7] -> [2, 7]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_batch_onlybigrams_skip0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_batch_onlybigrams_skip0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TfIdfVectorizer in ONNX — tf onlybigrams skip5](/blog/ai-onnx-tfidfvectorizer-tf-onlybigrams-skip5/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

In `TfIdfVectorizer`, neither the first edit (`8` to `9`) nor the second (`1` to `2`) changed `Y` beyond tolerance. That covers just two changes, at indices 6 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare this run with [`test_tfidfvectorizer_tf_batch_onlybigrams_skip5`](/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip5/). Start with `max_skip_count` (`0` here, `5` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

Look at the inputs for `test_tfidfvectorizer_tf_batch_onlybigrams_skip0`. Which value would you change first to make at least one difference visible in `Y`, and why?
