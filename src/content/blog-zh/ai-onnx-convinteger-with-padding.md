---
title: "ONNX ConvInteger：填充"
description: "输入端只改一笔，输出端的清单却有 4 行变化要记。ONNX ConvInteger（opset 10，test_convinteger_with_padding）中，x 展平后下标 4 处的值从 6 改为 7。"
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入与权重各自的零点会影响整数乘积的累加。

把输入 `x` 展平后，将索引 4 处的值从 `6` 改为 `7`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 1, 3, 3]` | `2, 3, 4, 5` |
| `w` | `uint8` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `x_zero_point` | `uint8` | `[]` | `1` |

模型显式指定的属性为 `{"pads": [1, 1, 1, 1]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convinteger_with_padding", 4)
```

## 输出结果

```text
x[flat 4]: 6 -> 7
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 1, 1]: 12 -> 13
```

## 换一个输入位置

```python
probe("test_convinteger_with_padding", 0)
```

```text
x[flat 0]: 2 -> 3
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `ConvInteger` 中分别改动 `x` 的展平索引 4 和 0，`y` 各有 4 项变化，最先报告的坐标分别是 `[0, 0, 1, 1]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_convinteger_with_padding` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
