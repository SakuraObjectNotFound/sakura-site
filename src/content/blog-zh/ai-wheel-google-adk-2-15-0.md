---
title: "google-adk 2.15.0 · interactions_utils.generate_content_via_interactions 增加显式参数 exclude_runtime_tag"
description: "从 google-adk 2.14.1 升到 2.15.0，exclude_runtime_tag 出现在 interactions_utils.generate_content_via_interactions 的显式形参里。代码评审里的一道眼力题，哪一项刚有了名牌？"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/google-adk/2.15.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.14.1 到 2.15.0 的变化

从 2.14.1 升到 2.15.0 时，先看 `google.adk.models.interactions_utils.generate_content_via_interactions` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `exclude_runtime_tag`

## 对照发行文件

对照对象是 `google_adk-2.14.1-py3-none-any.whl` 与 `google_adk-2.15.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-2.14.1-py3-none-any.whl" "google.adk.models.interactions_utils.generate_content_via_interactions"
python inspect_ai_wheel.py "google_adk-2.15.0-py3-none-any.whl" "google.adk.models.interactions_utils.generate_content_via_interactions"
```

[PyPI · 2.14.1 · 2026-11-12](https://pypi.org/project/google-adk/2.14.1/#files) · [PyPI · 2.15.0 · 2026-11-20](https://pypi.org/project/google-adk/2.15.0/#files)

## 在项目里做一次回归测试

保留一条在 2.14.1 下通过的 `generate_content_via_interactions` 调用，原样放到 2.15.0 里跑一遍。再按新签名给 `exclude_runtime_tag` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`google.adk.models.interactions_utils.generate_content_via_interactions` 在 2.15.0 新增了 `exclude_runtime_tag`，并给它留了默认值。我的第一条测试会沿用 2.14.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.15.0 调用 `generate_content_via_interactions` 时，省略 `exclude_runtime_tag` 会取什么值？你准备拿哪一项结果和 2.14.1 对照？
