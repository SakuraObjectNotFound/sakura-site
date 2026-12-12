---
title: "ONNX Col2Im：膨胀率"
description: "在 ONNX 18 号算子集中观察将列块还原到图像。固定 test_col2im_dilations 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻块重叠时，可以向同一个输出像素作贡献。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `input` 展平后，将索引 10 处的值从 `3` 改为 `4`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[1, 4, 5]` | `1, 5, 9, 13` |
| `image_shape` | `int64` | `[2]` | `6, 6` |
| `block_shape` | `int64` | `[2]` | `2, 2` |

模型显式指定的属性为 `{"dilations": [1, 5]}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_dilations", 10)
```

## 输出结果

```text
input[flat 10]: 3 -> 4
output: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 1
first [0, 0, 1, 0]: 8 -> 9
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_col2im_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Col2Im：将列块还原到图像的单点扰动](/zh/blog/ai-onnx-col2im/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `output` 的 `[0, 0, 1, 0]` 设检查点。该位置从 `8` 变到 `9`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `input` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
