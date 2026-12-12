---
title: "ONNX RNN：基础输入 循环网络 按批次"
description: "在 ONNX 22 号算子集中观察循环隐状态。固定 test_simple_rnn_batchwise 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个时间步的改动可能传递到后续隐状态。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `X` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `Y` 有 4 个位置的数值发生变化。输出 `Y_h` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 4, 2]` | `0.5, 0.5, 0.5, 0.5` |
| `R` | `float32` | `[1, 4, 4]` | `0.5, 0.5, 0.5, 0.5` |

模型显式指定的属性为 `{"hidden_size": 4, "layout": 1}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_simple_rnn_batchwise", 3)
```

## 输出结果

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 4] -> [3, 1, 1, 4]
changed = 4
first [1, 0, 0, 0]: 0.9981779 -> 0.9993293
Y_h: [3, 1, 4] -> [3, 1, 4]
changed = 4
first [1, 0, 0]: 0.9981779 -> 0.9993293
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_simple_rnn_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_simple_rnn_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RNN：序列 长度](/zh/blog/ai-onnx-rnn-seq-length/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `0.9981779` 变到 `0.9993293`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `X` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
