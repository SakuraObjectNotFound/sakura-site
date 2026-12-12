---
title: "ONNX NonZero：非零坐标的单点扰动"
description: "在 ONNX 13 号算子集中观察非零坐标。固定 test_nonzero_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

跨过零可以改变输出坐标的数量。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `condition` 展平后，将索引 2 处的值从 `True` 改为 `False`。输出 `result` 的形状从 `[2, 3]` 变成 `[2, 2]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonzero_example", 2)
```

## 输出结果

```text
condition[flat 2]: True -> False
result: [2, 3] -> [2, 2]
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonzero_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonzero_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
输出 `result` 从 `[2, 3]` 变成 `[2, 2]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考
保留其他输入，在 `condition` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
