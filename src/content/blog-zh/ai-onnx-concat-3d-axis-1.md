---
title: "ONNX Concat：3 维 轴 1"
description: "在 ONNX 13 号算子集中观察沿指定轴拼接。固定 test_concat_3d_axis_1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

拼接轴决定每个来源在输出中的起点。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `value0` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `value0` | `float32` | `[2, 2, 2]` | `1, 2, 3, 4` |
| `value1` | `float32` | `[2, 2, 2]` | `9, 10, 11, 12` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_3d_axis_1", 4)
```

## 输出结果

```text
value0[flat 4]: 5 -> 6
output: [2, 4, 2] -> [2, 4, 2]
changed = 1
first [1, 0, 0]: 5 -> 6
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_concat_3d_axis_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_3d_axis_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Concat：2 维 轴 0](/zh/blog/ai-onnx-concat-2d-axis-0/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `output` 的 `[1, 0, 0]` 设检查点。该位置从 `5` 变到 `6`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `value0` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
