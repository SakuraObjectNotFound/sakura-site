---
title: "ONNX ArgMin：移除归约轴 并列取末项"
description: "在 ONNX 13 号算子集中观察最小值的索引。固定 test_argmin_no_keepdims_example_select_last_index 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

当前最小值升高后，获选下标可能移动；并列时要核对选取规则。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `data` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `result` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 2, 3, 10` |

模型显式指定的属性为 `{"axis": 1, "keepdims": 0, "select_last_index": 1}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmin_no_keepdims_example_select_last_index", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
result: [2] -> [2]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_argmin_no_keepdims_example_select_last_index](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmin_no_keepdims_example_select_last_index)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ArgMin：移除归约轴](/zh/blog/ai-onnx-argmin-no-keepdims-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
输入 `data` 的改动在输出 `result` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
保留其他输入，在 `data` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
