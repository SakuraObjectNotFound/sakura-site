---
title: "ONNX ConvTranspose：3 维"
description: "输入端只改一笔，输出端的清单却有 54 行变化要记。ONNX ConvTranspose（opset 22，test_convtranspose_3d）中，X 展平后下标 30 处的值从 30 改为 31。"
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置会沿卷积核覆盖的范围向输出分配贡献。

把输入 `X` 展平后，将索引 30 处的值从 `30` 改为 `31`。输出 `Y` 有 54 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 4, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3, 3]` | `1, 1, 1, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_3d", 30)
```

## 输出结果

```text
X[flat 30]: 30 -> 31
Y: [1, 2, 5, 6, 7] -> [1, 2, 5, 6, 7]
changed = 54
first [0, 0, 1, 2, 0]: 90 -> 91
```

## 换一个输入位置

```python
probe("test_convtranspose_3d", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 5, 6, 7] -> [1, 2, 5, 6, 7]
changed = 54
first [0, 0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ConvTranspose：填充](/zh/blog/ai-onnx-convtranspose-pad/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `ConvTranspose` 中分别改动 `X` 的展平索引 30 和 0，`Y` 各有 54 项变化，最先报告的坐标分别是 `[0, 0, 1, 2, 0]` 和 `[0, 0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_convtranspose_3d` 里，若只记录 `first`，能判断这两组各 54 个位置有多少处重叠吗？还需要保存哪些索引？
