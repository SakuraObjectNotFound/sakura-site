---
title: "ONNX Max：逐元素最大值的单点扰动"
description: "在 ONNX 13 号算子集中观察逐元素最大值。固定 test_max_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动尚未胜出的输入可能保持当前最大值。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `data_0` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `result` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 2, 1` |
| `data_1` | `float32` | `[3]` | `1, 4, 4` |
| `data_2` | `float32` | `[3]` | `2, 5, 3` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_example", 1)
```

## 输出结果

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_max_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Max：float32](/zh/blog/ai-onnx-max-float32/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
输入 `data_0` 的改动在输出 `result` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
保留其他输入，在 `data_0` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
