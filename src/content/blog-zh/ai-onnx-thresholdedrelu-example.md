---
title: "ONNX ThresholdedRelu：把 1.2 改成 2.2，输出是多少？"
description: "阈值设为 2。输入 1.2 时输出为 0，输入 2.2 时算子保留完整的 2.2。"
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

这个算子逐个比较元素与阈值。只有 `x > 2` 时才原样输出 `x`，其余情况都输出 0。把 `1.9`、`2` 和 `2.1` 并排写在纸上，对应结果依次是 `0`、`0` 和 `2.1`。中间那个数最能检验代码里比较符有没有写对。

把输入 `x` 展平后，将索引 2 处的值从 `1.2` 改为 `2.2`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-1.5, 0, 1.2, 2` |

模型显式指定的属性为 `{"alpha": 2.0}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu_example", 2)
```

## 输出结果

```text
x[flat 2]: 1.2 -> 2.2
y: [5] -> [5]
changed = 1
first [2]: 0 -> 2.2
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

如果只断言输出里有一个值变了，错误的实现也可能通过。我会把刚好等于 2 的输入单独列出来，再检查超过门槛时是否保留了完整的输入值。

## 思考

假如把比较符从 `>` 改成 `>=`，开头的三组输入里，哪一组的结果会变？文中的单点实验能发现这处改动吗？
