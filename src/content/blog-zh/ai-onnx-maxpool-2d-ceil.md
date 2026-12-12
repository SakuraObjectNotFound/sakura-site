---
title: "ONNX MaxPool：2 维 向上取整"
description: "在 ONNX 22 号算子集中观察局部最大池化。固定 test_maxpool_2d_ceil 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

值或索引的胜出者更替时，窗口输出才可能变化。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `x` 展平后，将索引 8 处的值从 `9` 改为 `10`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"ceil_mode": 1, "kernel_shape": [3, 3], "strides": [2, 2]}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_2d_ceil", 8)
```

## 输出结果

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_ceil](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_ceil)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
保留其他输入，在 `x` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
