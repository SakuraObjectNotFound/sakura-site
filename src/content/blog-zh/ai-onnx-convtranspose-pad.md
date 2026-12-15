---
title: "ONNX ConvTranspose：填充"
description: "这次有连锁反应，18 个输出位置的差异越过了容差。ONNX ConvTranspose（opset 22，test_convtranspose_pad）中，X 展平后下标 4 处的值从 4 改为 5。"
pubDate: 2026-02-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置会沿卷积核覆盖的范围向输出分配贡献。

把输入 `X` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `Y` 有 18 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3]` | `1, 1, 1, 1` |

模型显式指定的属性为 `{"output_padding": [1, 1], "strides": [3, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_pad", 4)
```

## 输出结果

```text
X[flat 4]: 4 -> 5
Y: [1, 2, 10, 8] -> [1, 2, 10, 8]
changed = 18
first [0, 0, 3, 2]: 7 -> 8
```

## 换一个输入位置

```python
probe("test_convtranspose_pad", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 10, 8] -> [1, 2, 10, 8]
changed = 18
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `ConvTranspose` 中分别改动 `X` 的展平索引 4 和 0，`Y` 各有 18 项变化，最先报告的坐标分别是 `[0, 0, 3, 2]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_convtranspose_pad` 里，若只记录 `first`，能判断这两组各 18 个位置有多少处重叠吗？还需要保存哪些索引？
