---
title: "ONNX Attention：3 维 分组查询注意力"
description: "ONNX Attention（opset 23，test_attention_3d_gqa）中，Q 展平后下标 288 处的值从 0.4973914 改为 1.497391。这次有连锁反应，8 个输出位置的差异越过了容差。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单个分量也可能通过注意力权重影响多个位置。

把输入 `Q` 展平后，将索引 288 处的值从 `0.4973914` 改为 `1.497391`。输出 `Y` 有 8 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `Q` | `float32` | `[2, 4, 72]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 6, 24]` | `0.1604676, 0.8863047, 0.4463944, 0.9078756` |
| `V` | `float32` | `[2, 6, 24]` | `0.6002129, 0.9631973, 0.1478013, 0.2569166` |

模型显式指定的属性为 `{"kv_num_heads": 3, "q_num_heads": 9}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_3d_gqa", 288)
```

## 输出结果

```text
Q[flat 288]: 0.4973914 -> 1.497391
Y: [2, 4, 72] -> [2, 4, 72]
changed = 8
first [1, 0, 0]: 0.4974971 -> 0.4848378
```

## 换一个输入位置

```python
probe("test_attention_3d_gqa", 0)
```

```text
Q[flat 0]: 0.5488135 -> 1.548814
Y: [2, 4, 72] -> [2, 4, 72]
changed = 8
first [0, 0, 0]: 0.6527755 -> 0.6620674
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_attention_3d_gqa](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_3d_gqa)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Attention：4 维](/zh/blog/ai-onnx-attention-4d/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Attention` 中分别改动 `Q` 的展平索引 288 和 0，`Y` 各有 8 项变化，最先报告的坐标分别是 `[1, 0, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_attention_3d_gqa` 里，若只记录 `first`，能判断这两组各 8 个位置有多少处重叠吗？还需要保存哪些索引？
