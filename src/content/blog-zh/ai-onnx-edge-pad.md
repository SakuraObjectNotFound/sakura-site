---
title: "ONNX Pad：复制边缘值来填充"
description: "输入只动一格，输出却有 2 处跟着起身。ONNX Pad（opset 23，test_edge_pad）中，x 展平后下标 30 处的值从 0 改为 1。"
pubDate: 2026-10-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

填充模式决定边界值被复制、镜像还是替换为常量。

把输入 `x` 展平后，将索引 30 处的值从 `0` 改为 `1`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[1, 3, 4, 5]` | `1, 0, 0, 2` |
| `pads` | `int64` | `[8]` | `0, 0, 1, 1` |

模型显式指定的属性为 `{"mode": "edge"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_edge_pad", 30)
```

## 输出结果

```text
x[flat 30]: 0 -> 1
y: [1, 3, 6, 7] -> [1, 3, 6, 7]
changed = 2
first [0, 1, 3, 0]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_edge_pad", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 3, 6, 7] -> [1, 3, 6, 7]
changed = 4
first [0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_edge_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_edge_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Pad：环绕 填充](/zh/blog/ai-onnx-wrap-pad/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

每次都重新加载 `Pad` 的原始输入。改 `x` 的展平索引 30（`0` 到 `1`），`y` 有 2 项变化。改索引 0（`1` 到 `2`），变化的有 4 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_edge_pad` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
