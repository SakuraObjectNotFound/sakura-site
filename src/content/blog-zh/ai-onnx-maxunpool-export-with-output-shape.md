---
title: "ONNX MaxUnpool：导出 含 输出 形状"
description: "在 ONNX 22 号算子集中观察按池化索引还原位置。固定 test_maxunpool_export_with_output_shape 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

保存的池化索引决定值回到哪个位置。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `xT` 展平后，将索引 2 处的值从 `7` 改为 `8`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `xT` | `float32` | `[1, 1, 2, 2]` | `5, 6, 7, 8` |
| `xI` | `int64` | `[1, 1, 2, 2]` | `5, 7, 13, 15` |
| `output_shape` | `int64` | `[4]` | `1, 1, 5, 5` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "strides": [2, 2]}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxunpool_export_with_output_shape", 2)
```

## 输出结果

```text
xT[flat 2]: 7 -> 8
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 3, 1]: 7 -> 8
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_maxunpool_export_with_output_shape](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxunpool_export_with_output_shape)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MaxUnpool：导出 不含 输出 形状](/zh/blog/ai-onnx-maxunpool-export-without-output-shape/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `y` 的 `[0, 0, 3, 1]` 设检查点。该位置从 `7` 变到 `8`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `xT` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
