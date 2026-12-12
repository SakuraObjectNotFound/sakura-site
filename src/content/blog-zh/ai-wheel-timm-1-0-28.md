---
title: "timm 1.0.28 · Gemma4VitEncoder.forward_intermediates 增加显式参数 output_dict"
description: "对照 timm 的 1.0.27 和 1.0.28 两份 Python 发行文件，Gemma4VitEncoder.forward_intermediates 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-11", "source": "https://pypi.org/project/timm/1.0.28/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.27 到 1.0.28 的变化

从 1.0.27 升到 1.0.28 时，先看 `timm.models.gemma4_vit.Gemma4VitEncoder.forward_intermediates` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `output_dict`

## 对照发行文件

对照对象是 `timm-1.0.27-py3-none-any.whl` 与 `timm-1.0.28-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "timm-1.0.27-py3-none-any.whl" "timm.models.gemma4_vit.Gemma4VitEncoder.forward_intermediates"
python inspect_ai_wheel.py "timm-1.0.28-py3-none-any.whl" "timm.models.gemma4_vit.Gemma4VitEncoder.forward_intermediates"
```

[PyPI · 1.0.27 · 2026-05-08](https://pypi.org/project/timm/1.0.27/#files) · [PyPI · 1.0.28 · 2026-07-11](https://pypi.org/project/timm/1.0.28/#files)

## 在项目里做一次回归测试

保留一条在 1.0.27 下通过的 `forward_intermediates` 调用，原样放到 1.0.28 里跑一遍。再按新签名给 `output_dict` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `output_dict` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.0.28 调用 `forward_intermediates` 时，省略 `output_dict` 会取什么值？你准备拿哪一项结果和 1.0.27 对照？
