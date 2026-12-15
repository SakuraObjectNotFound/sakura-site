---
title: "ONNX RotaryEmbedding：含 旋转 维度"
description: "在 ONNX RotaryEmbedding 的 test_rotary_embedding_with_rotary_dim 样例里，input 展平后下标 96 处的值从 0.5865129 改为 1.586513，其余输入不动。一处小改动，在输出端收到了 2 份回信。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

成对坐标共同参与随位置而变的旋转。

把输入 `input` 展平后，将索引 96 处的值从 `0.5865129` 改为 `1.586513`。输出 `output` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[2, 4, 3, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `cos_cache` | `float32` | `[50, 4]` | `0.0163285, 0.1852323, 0.4012595, 0.9292914` |
| `sin_cache` | `float32` | `[50, 4]` | `0.05802916, 0.4344166, 0.3117959, 0.6963435` |
| `position_ids` | `int64` | `[2, 3]` | `9, 47, 36, 24` |

模型显式指定的属性为 `{"rotary_embedding_dim": 4}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rotary_embedding_with_rotary_dim", 96)
```

## 输出结果

```text
input[flat 96]: 0.5865129 -> 1.586513
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [1, 0, 0, 0]: -0.1000517 -> 0.4520265
```

## 换一个输入位置

```python
probe("test_rotary_embedding_with_rotary_dim", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [0, 0, 0, 0]: 0.1588506 -> 0.6761591
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rotary_embedding_with_rotary_dim](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rotary_embedding_with_rotary_dim)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RotaryEmbedding：3 维 输入](/zh/blog/ai-onnx-rotary-embedding-3d-input/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `RotaryEmbedding` 中分别改动 `input` 的展平索引 96 和 0，`output` 各有 2 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_rotary_embedding`](/zh/blog/ai-onnx-rotary-embedding/) 时，我会先核对 `rotary_embedding_dim`。本例中这一项为 `4`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_rotary_embedding_with_rotary_dim` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？
