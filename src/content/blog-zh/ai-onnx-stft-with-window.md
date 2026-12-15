---
title: "ONNX STFT：含 窗口"
description: "只动了一个数，输出却要画 9 个圈才能标完。ONNX STFT（opset 17，test_stft_with_window）中，signal 展平后下标 64 处的值从 64 改为 65。"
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

## 换一个输入位置

```python
probe("test_stft_with_window", 0)
```

```text
signal[flat 0]: 0 -> 1
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 0, 0, 0]: 56 -> 57
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_stft_with_window](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft_with_window)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX STFT：短时傅里叶变换的单点扰动](/zh/blog/ai-onnx-stft/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `STFT` 中分别改动 `signal` 的展平索引 64 和 0，`output` 各有 9 项变化，最先报告的坐标分别是 `[0, 8, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_stft_with_window` 里，若只记录 `first`，能判断这两组各 9 个位置有多少处重叠吗？还需要保存哪些索引？
