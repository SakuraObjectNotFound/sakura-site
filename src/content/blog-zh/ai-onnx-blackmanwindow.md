---
title: "ONNX BlackmanWindow：Blackman 窗的单点扰动"
description: "在 ONNX 17 号算子集中观察Blackman 窗。固定 test_blackmanwindow 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

窗长决定一个频谱分析帧里使用多少个系数。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `x` 展平后，将索引 0 处的值从 `10` 改为 `11`。输出 `y` 的形状从 `[10]` 变成 `[11]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[]` | `10` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_blackmanwindow", 0)
```

## 输出结果

```text
x[flat 0]: 10 -> 11
y: [10] -> [11]
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_blackmanwindow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_blackmanwindow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BlackmanWindow：对称](/zh/blog/ai-onnx-blackmanwindow-symmetric/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
输出 `y` 从 `[10]` 变成 `[11]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考
这个输入只有一个位置。若保持类型和形状、改用另一个有效取值，哪一种输出最值得先检查？
