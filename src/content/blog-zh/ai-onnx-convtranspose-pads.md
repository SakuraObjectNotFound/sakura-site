---
title: "ONNX ConvTranspose：设置转置卷积的填充量"
description: "输入端只改一笔，输出端的清单却有 18 行变化要记。在 ONNX ConvTranspose 的 test_convtranspose_pads 样例里，X 展平后下标 4 处的值从 4 改为 5，其余输入不动。"
pubDate: 2026-04-18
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

模型显式指定的属性为 `{"pads": [1, 2, 1, 2], "strides": [3, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_pads", 4)
```

## 输出结果

```text
X[flat 4]: 4 -> 5
Y: [1, 2, 7, 3] -> [1, 2, 7, 3]
changed = 18
first [0, 0, 2, 0]: 7 -> 8
```

## 换一个输入位置

```python
probe("test_convtranspose_pads", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 7, 3] -> [1, 2, 7, 3]
changed = 4
first [0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ConvTranspose：转置卷积的单点扰动](/zh/blog/ai-onnx-convtranspose/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

每次都重新加载 `ConvTranspose` 的原始输入。改 `X` 的展平索引 4（`4` 到 `5`），`Y` 有 18 项变化。改索引 0（`0` 到 `1`），变化的有 4 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_convtranspose_pads` 中，若把索引 4 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
