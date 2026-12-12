---
title: "mlx-lm 0.31.1 · sample_utils.make_logits_processors 增加显式参数 presence_penalty"
description: "对照 mlx-lm 的 0.30.7 和 0.31.1 两份 Python 发行文件，sample_utils.make_logits_processors 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://pypi.org/project/mlx-lm/0.31.1/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.30.7 到 0.31.1 的变化

从 0.30.7 升到 0.31.1 时，先看 `mlx_lm.sample_utils.make_logits_processors` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `presence_penalty`, `presence_context_size`, `frequency_penalty`, `frequency_context_size`

## 对照发行文件

对照对象是 `mlx_lm-0.30.7-py3-none-any.whl` 与 `mlx_lm-0.31.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.7-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
```

[PyPI · 0.30.7 · 2026-02-12](https://pypi.org/project/mlx-lm/0.30.7/#files) · [PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files)

## 在项目里做一次回归测试

保留一条在 0.30.7 下通过的 `make_logits_processors` 调用，原样放到 0.31.1 里跑一遍。再按新签名给 `presence_penalty` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `presence_penalty` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.31.1 调用 `make_logits_processors` 时，省略 `presence_penalty` 会取什么值？你准备拿哪一项结果和 0.30.7 对照？
