---
title: "TfIdfVectorizer in ONNX — counting bigrams with an empty unigram list"
description: "Hold the other inputs fixed in test_tfidfvectorizer_tf_onlybigrams_levelempty (opset 9) while flat index 6 of X goes from 8 to 9. One pen, one circle. That covers every changed value in this output."
pubDate: 2026-11-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX TfIdfVectorizer 的 test_tfidfvectorizer_tf_onlybigrams_levelempty 样例里，X 展平后下标 6 处的值从 8 改为 9，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
---

Changing a token can affect several n-gram counts before weighting.

At flat index 6 in `X`, change `8` to `9`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int32` | `[12]` | `1, 1, 3, 3` |

Explicit node attributes are `{"max_gram_length": 2, "max_skip_count": 0, "min_gram_length": 2, "mode": "TF", "ngram_counts": [0, 0], "ngram_indexes": [0, 1, 2], "pool_int64s": [5, 6, 7, 8, 6, 7]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tfidfvectorizer_tf_onlybigrams_levelempty", 6)
```

## What changed in the output

```text
X[flat 6]: 8 -> 9
Y: [3] -> [3]
changed = 1
first [1]: 1 -> 0
```

## Try a different input position

```python
probe("test_tfidfvectorizer_tf_onlybigrams_levelempty", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tfidfvectorizer_tf_onlybigrams_levelempty](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tfidfvectorizer_tf_onlybigrams_levelempty)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TfIdfVectorizer in ONNX — tf uniandbigrams skip5](/blog/ai-onnx-tfidfvectorizer-tf-uniandbigrams-skip5/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `TfIdfVectorizer` fixture. Perturbing `X` at flat index 6 (`8` to `9`) changes one entry in `Y`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_tfidfvectorizer_tf_onlybigrams_skip5`](/blog/ai-onnx-tfidfvectorizer-tf-onlybigrams-skip5/). Start with `max_skip_count` (`0` here, `5` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_tfidfvectorizer_tf_onlybigrams_levelempty`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
