---
title: "ONNX STFT：短时傅里叶变换的单点扰动"
description: "输入端只改一笔，输出端的清单却有 18 行变化要记。在 ONNX STFT 的 test_stft 样例里，signal 展平后下标 64 处的值从 64 改为 65，其余输入不动。"
pubDate: 2026-05-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

帧之间有重叠时，一个样本能影响多个频率桶。

把输入 `signal` 展平后，将索引 64 处的值从 `64` 改为 `65`。输出 `output` 有 18 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `signal` | `float32` | `[1, 128, 1]` | `0, 1, 2, 3` |
| `frame_step` | `int64` | `[]` | `8` |
| `frame_length` | `int64` | `[]` | `16` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_stft", 64)
```

## 输出结果

```text
signal[flat 64]: 64 -> 65
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 18
first [0, 7, 0, 0]: 1016 -> 1017
```

## 换一个输入位置

```python
probe("test_stft", 0)
```

```text
signal[flat 0]: 0 -> 1
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 0, 0, 0]: 120 -> 121
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_stft](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `STFT` 的原始输入。改 `signal` 的展平索引 64（`64` 到 `65`），`output` 有 18 项变化。改索引 0（`0` 到 `1`），变化的有 9 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_stft` 中，若把索引 64 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
