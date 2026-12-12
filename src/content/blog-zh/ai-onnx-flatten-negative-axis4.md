---
title: "ONNX Flatten：axis = -4 时，索引 60 落在第几行？"
description: "把 120 个值排成 1 行、120 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入有四维。先把负轴换算成从头计数的位置，−4 + 4 = 0。所有维度都在分界线右边，输出只有一行，共 2 × 3 × 4 × 5 = 120 列。

行列从 0 开始编号。把索引 60 除以每行的元素数，得到 `60 = 0 × 120 + 60`。商是行号，余数是列号，所以要找的位置是 `[0, 60]`。

把输入 `a` 展平后，将索引 60 处的值从 `0.1589696` 改为 `1.15897`。输出 `b` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": -4}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_negative_axis4", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_negative_axis4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_negative_axis4)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Flatten：axis = 3 时，索引 60 落在第几行？](/zh/blog/ai-onnx-flatten-axis3/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我还会检查前一个元素。索引 59 和 60 分别落在 `[0, 59]` 和 `[0, 60]`。两点还在同一行，列号相差 1。这两个坐标可以一起写进回归测试，检查展平时的元素顺序。

## 思考

如果把改动移到索引 119，你预计它会落在哪一行、哪一列？试着用行号乘以列数再加上列号，检查能否还原出 119。
