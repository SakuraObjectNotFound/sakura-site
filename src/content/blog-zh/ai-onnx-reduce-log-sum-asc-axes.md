---
title: "ONNX ReduceLogSum：升序 轴组"
description: "在 ONNX 18 号算子集中观察和的对数。固定 test_reduce_log_sum_asc_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

沿指定轴求和之后才取对数。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `data` 展平后，将索引 30 处的值从 `0.3185689` 改为 `1.318569`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.1589696, 0.1103751, 0.6563296, 0.138183` |
| `axes` | `int64` | `[2]` | `0, 1` |

模型显式指定的属性为 `{"keepdims": 0}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_asc_axes", 30)
```

## 输出结果

```text
data[flat 30]: 0.3185689 -> 1.318569
reduced: [5] -> [5]
changed = 1
first [0]: 1.553096 -> 1.745031
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_asc_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_asc_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSum：默认参数](/zh/blog/ai-onnx-reduce-log-sum-default/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
我会先在输出 `reduced` 的 `[0]` 设检查点。该位置从 `1.553096` 变到 `1.745031`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `data` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
