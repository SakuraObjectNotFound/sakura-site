---
title: "ONNX RMSNormalization：沿轴 1 处理 2 维张量"
description: "找不同有点费眼睛，这一轮输出共变了 4 处。在 ONNX RMSNormalization 的 test_rms_normalization_2d_axis1 样例里，X 展平后下标 6 处的值从 0.9500884 改为 1.950089，其余输入不动。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

归一化轴上的元素共用均方根分母。

把输入 `X` 展平后，将索引 6 处的值从 `0.9500884` 改为 `1.950089`。输出 `Y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4]` | `1.230291, 1.20238, -0.3873268, -0.3023027` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_2d_axis1", 6)
```

## 输出结果

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: 1.983293 -> 1.598066
```

## 换一个输入位置

```python
probe("test_rms_normalization_2d_axis1", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 1.427057 -> 1.832164
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_2d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_2d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RMSNormalization：2 维 轴 0](/zh/blog/ai-onnx-rms-normalization-2d-axis0/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `RMSNormalization` 中分别改动 `X` 的展平索引 6 和 0，`Y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_rms_normalization_2d_axis1` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
