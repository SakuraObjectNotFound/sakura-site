---
title: "unsloth-zoo 2026.12.1 · matmul.lane_qmm_geometry 增加显式参数 bits"
description: "对照 unsloth-zoo 的 2026.11.13 和 2026.12.1 两份 Python 发行文件，matmul.lane_qmm_geometry 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/unsloth-zoo/2026.12.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.11.13 到 2026.12.1 的变化

从 2026.11.13 升到 2026.12.1 时，先看 `unsloth_zoo.mlx.matmul.lane_qmm_geometry` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `bits`, `dtype`, `reader`, `codes`
- 新增无默认值项 · `bits`, `dtype`

## 对照发行文件

对照对象是 `unsloth_zoo-2026.11.13-py3-none-any.whl` 与 `unsloth_zoo-2026.12.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.11.13-py3-none-any.whl" "unsloth_zoo.mlx.matmul.lane_qmm_geometry"
python inspect_ai_wheel.py "unsloth_zoo-2026.12.1-py3-none-any.whl" "unsloth_zoo.mlx.matmul.lane_qmm_geometry"
```

[PyPI · 2026.11.13 · 2026-11-30](https://pypi.org/project/unsloth-zoo/2026.11.13/#files) · [PyPI · 2026.12.1 · 2026-12-04](https://pypi.org/project/unsloth-zoo/2026.12.1/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在记录里单列 `bits` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `bits`？如果拿不到这个值，调用 `lane_qmm_geometry` 的流程应该在哪一步停下来？
