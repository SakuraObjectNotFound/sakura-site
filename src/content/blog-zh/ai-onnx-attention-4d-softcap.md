---
title: "ONNX Attention：4 维 软上限"
description: "找不同有点费眼睛，这一轮输出共变了 8 处。ONNX Attention（opset 23，test_attention_4d_softcap）中，Q 展平后下标 96 处的值从 0.5865129 改为 1.586513。"
pubDate: 2026-07-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单个分量也可能通过注意力权重影响多个位置。

把输入 `Q` 展平后，将索引 96 处的值从 `0.5865129` 改为 `1.586513`。输出 `Y` 有 8 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `Q` | `float32` | `[2, 3, 4, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 3, 6, 8]` | `0.186193, 0.9443724, 0.7395508, 0.4904588` |
| `V` | `float32` | `[2, 3, 6, 8]` | `0.07086978, 0.292794, 0.1523547, 0.4174864` |

模型显式指定的属性为 `{"softcap": 2.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_4d_softcap", 96)
```

## 输出结果

```text
Q[flat 96]: 0.5865129 -> 1.586513
Y: [2, 3, 4, 8] -> [2, 3, 4, 8]
changed = 8
first [1, 0, 0, 0]: 0.6456765 -> 0.6299255
```

## 换一个输入位置

```python
probe("test_attention_4d_softcap", 0)
```

```text
Q[flat 0]: 0.5488135 -> 1.548814
Y: [2, 3, 4, 8] -> [2, 3, 4, 8]
changed = 8
first [0, 0, 0, 0]: 0.503814 -> 0.5052186
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_attention_4d_softcap](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_4d_softcap)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Attention：4 维 缩放](/zh/blog/ai-onnx-attention-4d-scaled/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Attention` 中分别改动 `Q` 的展平索引 96 和 0，`Y` 各有 8 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_attention_4d`](/zh/blog/ai-onnx-attention-4d/) 时，我会先核对 `softcap`。本例中这一项为 `2.0`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_attention_4d_softcap` 里，若只记录 `first`，能判断这两组各 8 个位置有多少处重叠吗？还需要保存哪些索引？
