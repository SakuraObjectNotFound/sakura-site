---
title: "timm 1.0.26 · Block.forward 增加显式参数 is_causal"
description: "对照 timm 的 1.0.25 和 1.0.26 两份 Python 发行文件，Block.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/timm/1.0.26/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.25 到 1.0.26 的变化

从 1.0.25 升到 1.0.26 时，先看 `timm.models.vision_transformer.Block.forward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `is_causal`

## 对照发行文件

对照对象是 `timm-1.0.25-py3-none-any.whl` 与 `timm-1.0.26-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "timm-1.0.25-py3-none-any.whl" "timm.models.vision_transformer.Block.forward"
python inspect_ai_wheel.py "timm-1.0.26-py3-none-any.whl" "timm.models.vision_transformer.Block.forward"
```

[PyPI · 1.0.25 · 2026-02-23](https://pypi.org/project/timm/1.0.25/#files) · [PyPI · 1.0.26 · 2026-03-23](https://pypi.org/project/timm/1.0.26/#files)

## 在项目里做一次回归测试

保留一条在 1.0.25 下通过的 `forward` 调用，原样放到 1.0.26 里跑一遍。再按新签名给 `is_causal` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `is_causal` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.0.26 调用 `forward` 时，省略 `is_causal` 会取什么值？你准备拿哪一项结果和 1.0.25 对照？
