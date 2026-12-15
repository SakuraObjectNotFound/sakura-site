---
title: "ONNX ConvTranspose：分组 2"
description: "在 ONNX ConvTranspose 的 test_convtranspose_group_2 样例里，X 展平后下标 9 处的值从 9 改为 10，其余输入不动。只动了一个数，输出却要画 9 个圈才能标完。"
pubDate: 2026-07-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置会沿卷积核覆盖的范围向输出分配贡献。

把输入 `X` 展平后，将索引 9 处的值从 `9` 改为 `10`。输出 `Y` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 2, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[2, 1, 3, 3]` | `1, 1, 1, 1` |

模型显式指定的属性为 `{"group": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_group_2", 9)
```

## 输出结果

```text
X[flat 9]: 9 -> 10
Y: [1, 2, 5, 5] -> [1, 2, 5, 5]
changed = 9
first [0, 1, 0, 0]: 9 -> 10
```

## 换一个输入位置

```python
probe("test_convtranspose_group_2", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 5, 5] -> [1, 2, 5, 5]
changed = 9
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_group_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_group_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ConvTranspose：填充](/zh/blog/ai-onnx-convtranspose-pads/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `ConvTranspose` 中分别改动 `X` 的展平索引 9 和 0，`Y` 各有 9 项变化，最先报告的坐标分别是 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_convtranspose_group_2` 里，若只记录 `first`，能判断这两组各 9 个位置有多少处重叠吗？还需要保存哪些索引？
