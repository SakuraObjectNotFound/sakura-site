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

帧之间有重叠时，一个样本能影响多个频率桶。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `signal` 展平后，将索引 64 处的值从 `64` 改为 `65`。输出 `output` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `signal` | `float32` | `[1, 128, 1]` | `0, 1, 2, 3` |
| `frame_step` | `int64` | `[]` | `8` |
| `window` | `float32` | `[16]` | `1, 0.9619398, 0.8535534, 0.6913418` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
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
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_stft_with_window](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft_with_window)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX STFT：短时傅里叶变换的单点扰动](/zh/blog/ai-onnx-stft/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `output` 的 `[0, 8, 0, 0]` 设检查点。该位置从 `568.0001` 变到 `569.0001`，同一输出共有 9 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `signal` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
