---
title: "ONNX Split：1 维 不均分 拆分 算子集 18"
description: "在 ONNX 18 号算子集中观察按轴拆分张量。固定 test_split_1d_uneven_split_opset18 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分割边界决定哪一个输出接收到改动位置。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `input` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `output_1` 的数值都在允许的误差范围内。输出 `output_2` 有 1 个位置的数值发生变化。输出 `output_3` 的数值都在允许的误差范围内。输出 `output_4` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[7]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"num_outputs": 4}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_1d_uneven_split_opset18", 3)
```

## 输出结果

```text
input[flat 3]: 4 -> 5
output_1: [2] -> [2]
changed = 0
output_2: [2] -> [2]
changed = 1
first [1]: 4 -> 5
output_3: [2] -> [2]
changed = 0
output_4: [1] -> [1]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_split_1d_uneven_split_opset18](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_1d_uneven_split_opset18)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Split：均分 分段 2 维](/zh/blog/ai-onnx-split-equal-parts-2d/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
输入 `input` 的改动在输出 `output_1` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
保留其他输入，在 `input` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
