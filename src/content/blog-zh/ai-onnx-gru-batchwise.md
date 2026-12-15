---
title: "ONNX GRU：按批次"
description: "ONNX GRU（opset 22，test_gru_batchwise）中，X 展平后下标 3 处的值从 4 改为 5。这次有连锁反应，12 个输出位置的差异越过了容差。"
pubDate: 2026-03-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

更新门和重置门决定这次改动能在后续保留多少。

把输入 `X` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `Y` 有 6 个位置的数值发生变化。输出 `Y_h` 有 6 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 18, 2]` | `0.2, 0.2, 0.2, 0.2` |
| `R` | `float32` | `[1, 18, 6]` | `0.2, 0.2, 0.2, 0.2` |

模型显式指定的属性为 `{"hidden_size": 6, "layout": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_batchwise", 3)
```

## 输出结果

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 6] -> [3, 1, 1, 6]
changed = 6
first [1, 0, 0, 0]: 0.1751368 -> 0.1548234
Y_h: [3, 1, 6] -> [3, 1, 6]
changed = 6
first [1, 0, 0]: 0.1751368 -> 0.1548234
```

## 换一个输入位置

```python
probe("test_gru_batchwise", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3, 1, 1, 6] -> [3, 1, 1, 6]
changed = 6
first [0, 0, 0, 0]: 0.1903002 -> 0.2058683
Y_h: [3, 1, 6] -> [3, 1, 6]
changed = 6
first [0, 0, 0]: 0.1903002 -> 0.2058683
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gru_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GRU：默认值](/zh/blog/ai-onnx-gru-defaults/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `GRU` 中分别改动 `X` 的展平索引 3 和 0，`Y` 各有 6 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_gru_batchwise` 里，若只记录 `first`，能判断这两组各 6 个位置有多少处重叠吗？还需要保存哪些索引？
