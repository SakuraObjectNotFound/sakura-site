---
title: "mlx-vlm 0.6.8 · convert.convert 增加显式参数 quant_method"
description: "从 mlx-vlm 0.6.7 升到 0.6.8，quant_method 出现在 convert.convert 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/mlx-vlm/0.6.8/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.6.7 到 0.6.8 的变化

从 0.6.7 升到 0.6.8 时，先看 `mlx_vlm.convert.convert` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `quant_method`, `calibration`, `calibration_data`

## 对照发行文件

对照对象是 `mlx_vlm-0.6.7-py3-none-any.whl` 与 `mlx_vlm-0.6.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.7-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.8-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.7 · 2026-07-23](https://pypi.org/project/mlx-vlm/0.6.7/#files) · [PyPI · 0.6.8 · 2026-07-27](https://pypi.org/project/mlx-vlm/0.6.8/#files)

## 在项目里做一次回归测试

保留一条在 0.6.7 下通过的 `convert` 调用，原样放到 0.6.8 里跑一遍。再按新签名给 `quant_method` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`mlx_vlm.convert.convert` 在 0.6.8 新增了 `quant_method`，并给它留了默认值。我的第一条测试会沿用 0.6.7 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mlx_vlm.convert.convert` 的参数？从 0.6.7 升到 0.6.8 后，怎样用一次测试查明 `quant_method` 是否仍由这一层决定？
