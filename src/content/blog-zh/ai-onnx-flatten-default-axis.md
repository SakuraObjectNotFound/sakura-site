---
title: "ONNX Flatten：默认轴 时，索引 60 落在第几行？"
description: "把 120 个值排成 5 行、24 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

模型省略了 axis 属性，默认值是 1。这里第一维是 5，余下三维并成 4 × 3 × 2 = 24 列。

行列从 0 开始编号。把索引 60 除以每行的元素数，得到 `60 = 2 × 24 + 12`。商是行号，余数是列号，所以要找的位置是 `[2, 12]`。

把输入 `a` 展平后，将索引 60 处的值从 `0.1589696` 改为 `1.15897`。输出 `b` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Flatten：axis = -4 时，索引 60 落在第几行？](/zh/blog/ai-onnx-flatten-negative-axis4/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

我还会检查前一个元素。索引 59 和 60 分别落在 `[2, 11]` 和 `[2, 12]`。两点还在同一行，列号相差 1。这两个坐标可以一起写进回归测试，检查展平时的元素顺序。

## 思考

如果把改动移到索引 119，你预计它会落在哪一行、哪一列？试着用行号乘以列数再加上列号，检查能否还原出 119。
