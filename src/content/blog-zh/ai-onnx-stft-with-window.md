---
title: "ONNX STFT：含 窗口"
description: "在 ONNX 17 号算子集中观察短时傅里叶变换。固定 test_stft_with_window 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

帧之间有重叠时，一个样本能影响多个频率桶。

把输入 `signal` 展平后，将索引 64 处的值从 `64` 改为 `65`。输出 `output` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `signal` | `float32` | `[1, 128, 1]` | `0, 1, 2, 3` |
| `frame_step` | `int64` | `[]` | `8` |
| `window` | `float32` | `[16]` | `1, 0.9619398, 0.8535534, 0.6913418` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_stft_with_window", 64)
```

## 输出结果

```text
signal[flat 64]: 64 -> 65
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 8, 0, 0]: 568.0001 -> 569.0001
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_stft_with_window](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft_with_window)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX STFT：短时傅里叶变换的单点扰动](/zh/blog/ai-onnx-stft/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `output` 的 `[0, 8, 0, 0]` 设检查点。该位置从 `568.0001` 变到 `569.0001`，同一输出共有 9 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`output` 有 261 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
