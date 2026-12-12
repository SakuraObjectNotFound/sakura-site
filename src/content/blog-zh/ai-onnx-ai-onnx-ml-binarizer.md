---
title: "ONNX Binarizer：ai onnx ml binarizer"
description: "在 ONNX 1 号算子集中观察阈值二值化。固定 test_ai_onnx_ml_binarizer 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

数值越过阈值时，二值结果才会翻转。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `X` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `Y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"threshold": 1.0}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_ai_onnx_ml_binarizer", 30)
```

## 输出结果

```text
X[flat 30]: 0.1549474 -> 1.154947
Y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_binarizer](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_binarizer)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `Y` 的 `[1, 2, 0]` 设检查点。该位置从 `0` 变到 `1`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `X` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
