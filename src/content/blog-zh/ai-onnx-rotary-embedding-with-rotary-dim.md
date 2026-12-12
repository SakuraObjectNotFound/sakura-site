---
title: "ONNX RotaryEmbedding：含 旋转 维度"
description: "在 ONNX 23 号算子集中观察旋转位置编码。固定 test_rotary_embedding_with_rotary_dim 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

成对坐标共同参与随位置而变的旋转。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `input` 展平后，将索引 96 处的值从 `0.5865129` 改为 `1.586513`。输出 `output` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[2, 4, 3, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `cos_cache` | `float32` | `[50, 4]` | `0.0163285, 0.1852323, 0.4012595, 0.9292914` |
| `sin_cache` | `float32` | `[50, 4]` | `0.05802916, 0.4344166, 0.3117959, 0.6963435` |
| `position_ids` | `int64` | `[2, 3]` | `9, 47, 36, 24` |

模型显式指定的属性为 `{"rotary_embedding_dim": 4}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rotary_embedding_with_rotary_dim", 96)
```

## 输出结果

```text
input[flat 96]: 0.5865129 -> 1.586513
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [1, 0, 0, 0]: -0.1000517 -> 0.4520265
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rotary_embedding_with_rotary_dim](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rotary_embedding_with_rotary_dim)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RotaryEmbedding：3 维 输入](/zh/blog/ai-onnx-rotary-embedding-3d-input/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `output` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `-0.1000517` 变到 `0.4520265`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `input` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
