---
title: "ONNX Slice：负值 步长"
description: "在 ONNX 13 号算子集中观察对轴切片。固定 test_slice_neg_steps 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

选区外元素的改动无法传到结果。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `x` 展平后，将索引 500 处的值从 `0.3827324` 改为 `1.382732`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[3]` | `20, 10, 4` |
| `ends` | `int64` | `[3]` | `0, 0, 1` |
| `axes` | `int64` | `[3]` | `0, 1, 2` |
| `steps` | `int64` | `[3]` | `-1, -3, -2` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_neg_steps", 500)
```

## 输出结果

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [19, 3, 2] -> [19, 3, 2]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_slice_neg_steps](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_neg_steps)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Slice：负值](/zh/blog/ai-onnx-slice-neg/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
保留其他输入，在 `x` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
