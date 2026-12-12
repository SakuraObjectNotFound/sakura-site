---
title: "mlx-vlm 0.3.12 · generate.generate_step 增加显式参数 sampler"
description: "对照 mlx-vlm 的 0.3.11 和 0.3.12 两份 Python 发行文件，generate.generate_step 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-16", "source": "https://pypi.org/project/mlx-vlm/0.3.12/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.11 到 0.3.12 的变化

从 0.3.11 升到 0.3.12 时，先看 `mlx_vlm.generate.generate_step` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sampler`

## 对照发行文件

对照对象是 `mlx_vlm-0.3.11-py3-none-any.whl` 与 `mlx_vlm-0.3.12-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.3.11-py3-none-any.whl" "mlx_vlm.generate.generate_step"
python inspect_ai_wheel.py "mlx_vlm-0.3.12-py3-none-any.whl" "mlx_vlm.generate.generate_step"
```

[PyPI · 0.3.11 · 2026-02-04](https://pypi.org/project/mlx-vlm/0.3.11/#files) · [PyPI · 0.3.12 · 2026-02-16](https://pypi.org/project/mlx-vlm/0.3.12/#files)

## 在项目里做一次回归测试

保留一条在 0.3.11 下通过的 `generate_step` 调用，原样放到 0.3.12 里跑一遍。再按新签名给 `sampler` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`mlx_vlm.generate.generate_step` 在 0.3.12 新增了 `sampler`，并给它留了默认值。我的第一条测试会沿用 0.3.11 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.3.12 调用 `generate_step` 时，省略 `sampler` 会取什么值？你准备拿哪一项结果和 0.3.11 对照？
