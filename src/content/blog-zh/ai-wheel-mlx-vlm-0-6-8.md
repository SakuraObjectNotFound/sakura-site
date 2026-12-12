---
title: "mlx-vlm 0.6.8 · convert.convert 增加显式参数 quant_method"
description: "对照 mlx-vlm 的 0.6.7 和 0.6.8 两份 Python 发行文件，convert.convert 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.7-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.8-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.7 · 2026-07-23](https://pypi.org/project/mlx-vlm/0.6.7/#files) · [PyPI · 0.6.8 · 2026-07-27](https://pypi.org/project/mlx-vlm/0.6.8/#files)

## 在项目里做一次回归测试

保留一条在 0.6.7 下通过的 `convert` 调用，原样放到 0.6.8 里跑一遍。再按新签名给 `quant_method` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `quant_method` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.6.8 调用 `convert` 时，省略 `quant_method` 会取什么值？你准备拿哪一项结果和 0.6.7 对照？
