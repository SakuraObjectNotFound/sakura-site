---
title: "diffusers 0.38.0 · pipeline_loading_utils.load_sub_model 增加显式参数 use_flashpack"
description: "对照 diffusers 的 0.37.1 和 0.38.0 两份 Python 发行文件，pipeline_loading_utils.load_sub_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-01", "source": "https://pypi.org/project/diffusers/0.38.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.37.1 到 0.38.0 的变化

从 0.37.1 升到 0.38.0 时，先看 `diffusers.pipelines.pipeline_loading_utils.load_sub_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `use_flashpack`, `trust_remote_code`

## 对照发行文件

对照对象是 `diffusers-0.37.1-py3-none-any.whl` 与 `diffusers-0.38.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "diffusers-0.37.1-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.37.1 · 2026-03-25](https://pypi.org/project/diffusers/0.37.1/#files) · [PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files)

## 在项目里做一次回归测试

保留一条在 0.37.1 下通过的 `load_sub_model` 调用，原样放到 0.38.0 里跑一遍。再按新签名给 `use_flashpack` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `use_flashpack` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.38.0 调用 `load_sub_model` 时，省略 `use_flashpack` 会取什么值？你准备拿哪一项结果和 0.37.1 对照？
