---
title: "ONNX CastLike：浮点 转 DOUBLE"
description: "在 ONNX 23 号算子集中观察对齐目标类型。固定 test_castlike_FLOAT_to_DOUBLE 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

第二个张量为第一个张量指定目标类型。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `input` 展平后，将索引 6 处的值从 `0.7781568` 改为 `1.778157`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 4]` | `0.5680445, 0.9255967, 0.07103606, 0.0871293` |
| `like` | `float64` | `[1]` | `0.5680445` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_FLOAT_to_DOUBLE", 6)
```

## 输出结果

```text
input[flat 6]: 0.7781568 -> 1.778157
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.7781568 -> 1.778157
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_castlike_FLOAT_to_DOUBLE](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_FLOAT_to_DOUBLE)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CastLike：FLOAT16 转 浮点](/zh/blog/ai-onnx-castlike-float16-to-float/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `output` 的 `[1, 2]` 设检查点。该位置从 `0.7781568` 变到 `1.778157`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `input` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
