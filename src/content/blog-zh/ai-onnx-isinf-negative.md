---
title: "ONNX IsInf：负值"
description: "在 ONNX 20 号算子集中观察无穷值识别。固定 test_isinf_negative 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有进入或离开无穷值分类时掩码才会变化。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `x` 展平后，将索引 3 处的值从 `-3.6` 改为 `-2.6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.7, nan, inf, -3.6` |

模型显式指定的属性为 `{"detect_positive": 0}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isinf_negative", 3)
```

## 输出结果

```text
x[flat 3]: -3.6 -> -2.6
y: [6] -> [6]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_isinf_negative](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isinf_negative)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX IsInf：无穷值识别的单点扰动](/zh/blog/ai-onnx-isinf/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
保留其他输入，在 `x` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
