---
title: "ONNX Attention：4 维 分组查询注意力"
description: "在 ONNX 23 号算子集中观察注意力权重与输出。固定 test_attention_4d_gqa 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单个分量也可能通过注意力权重影响多个位置。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `Q` 展平后，将索引 288 处的值从 `0.4973914` 改为 `1.497391`。输出 `Y` 有 8 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `Q` | `float32` | `[2, 9, 4, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 3, 6, 8]` | `0.1604676, 0.8863047, 0.4463944, 0.9078756` |
| `V` | `float32` | `[2, 3, 6, 8]` | `0.6002129, 0.9631973, 0.1478013, 0.2569166` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_4d_gqa", 288)
```

## 输出结果

```text
Q[flat 288]: 0.4973914 -> 1.497391
Y: [2, 9, 4, 8] -> [2, 9, 4, 8]
changed = 8
first [1, 0, 0, 0]: 0.4974971 -> 0.4848378
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_attention_4d_gqa](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_4d_gqa)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Attention：4 维 软上限](/zh/blog/ai-onnx-attention-4d-softcap/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `0.4974971` 变到 `0.4848378`，同一输出共有 8 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `Q` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
