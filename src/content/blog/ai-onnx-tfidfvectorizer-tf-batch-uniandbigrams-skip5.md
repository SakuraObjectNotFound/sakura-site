---
title: "TfIdfVectorizer in ONNX — tf batch uniandbigrams skip5"
description: "Trace TfIdfVectorizer on fixture test_tfidfvectorizer_tf_batch_uniandbigrams_skip5 at opset 9. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 9 号算子集中观察词项权重向量。固定 test_tfidfvectorizer_tf_batch_uniandbigrams_skip5 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a token can affect several n-gram counts before weighting. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 6 in `X`, change `8` to `9`. All values in `Y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int32` | `[2, 6]` | `1, 1, 3, 3` |

Explicit node attributes are `{"max_gram_length": 2, "max_skip_count": 5, "min_gram_length": 1, "mode": "TF", "ngram_counts": [0, 4], "ngram_indexes": [0, 1, 2, 3, 4, 5, 6], "pool_int64s": [2, 3, 5, 4, 5, 6, 7, 8, 6, 7]}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_batch_uniandbigrams_skip5", 6)
```

## What changed in the output

```text
X[flat 6]: 8 -> 9
Y: [2, 7] -> [2, 7]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_batch_uniandbigrams_skip5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_batch_uniandbigrams_skip5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TfIdfVectorizer in ONNX — tf batch onlybigrams skip5](/blog/ai-onnx-tfidfvectorizer-tf-batch-onlybigrams-skip5/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Changing `X` produced no difference above tolerance in `Y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
