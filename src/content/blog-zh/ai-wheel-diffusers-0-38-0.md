---
title: "diffusers 0.38.0 · pipeline_loading_utils.load_sub_model 增加显式参数 use_flashpack"
description: "只看包名看不出这点变化，放大到函数签名试试。pipeline_loading_utils.load_sub_model 在 diffusers 0.38.0 明列了 use_flashpack，0.37.1 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "diffusers-0.37.1-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.37.1 · 2026-03-25](https://pypi.org/project/diffusers/0.37.1/#files) · [PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files)

## 在项目里做一次回归测试

保留一条在 0.37.1 下通过的 `load_sub_model` 调用，原样放到 0.38.0 里跑一遍。再按新签名给 `use_flashpack` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`diffusers.pipelines.pipeline_loading_utils.load_sub_model` 在 0.38.0 新增了 `use_flashpack`，并给它留了默认值。我的第一条测试会沿用 0.37.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `diffusers.pipelines.pipeline_loading_utils.load_sub_model` 的参数？从 0.37.1 升到 0.38.0 后，怎样用一次测试查明 `use_flashpack` 是否仍由这一层决定？
