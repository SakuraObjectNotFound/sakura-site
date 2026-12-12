---
title: "mlx-vlm 0.8.0 · utils.load_model 增加显式参数 sharding_group"
description: "对照 mlx-vlm 的 0.7.12 和 0.8.0 两份 Python 发行文件，utils.load_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-16", "source": "https://pypi.org/project/mlx-vlm/0.8.0/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.7.12 到 0.8.0 的变化

从 0.7.12 升到 0.8.0 时，先看 `mlx_vlm.utils.load_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sharding_group`, `progress_callback`

## 对照发行文件

对照对象是 `mlx_vlm-0.7.12-py3-none-any.whl` 与 `mlx_vlm-0.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.7.12-py3-none-any.whl" "mlx_vlm.utils.load_model"
python inspect_ai_wheel.py "mlx_vlm-0.8.0-py3-none-any.whl" "mlx_vlm.utils.load_model"
```

[PyPI · 0.7.12 · 2026-11-04](https://pypi.org/project/mlx-vlm/0.7.12/#files) · [PyPI · 0.8.0 · 2026-11-16](https://pypi.org/project/mlx-vlm/0.8.0/#files)

## 在项目里做一次回归测试

保留一条在 0.7.12 下通过的 `load_model` 调用，原样放到 0.8.0 里跑一遍。再按新签名给 `sharding_group` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`mlx_vlm.utils.load_model` 在 0.8.0 新增了 `sharding_group`，并给它留了默认值。我的第一条测试会沿用 0.7.12 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mlx_vlm.utils.load_model` 的参数？从 0.7.12 升到 0.8.0 后，怎样用一次测试查明 `sharding_group` 是否仍由这一层决定？
