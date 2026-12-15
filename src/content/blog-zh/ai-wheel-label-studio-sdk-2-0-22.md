---
title: "label-studio-sdk 2.0.22 · PromptsClient.subset_tasks 增加显式参数 alignment_class"
description: "只看包名看不出这点变化，放大到函数签名试试。从 label-studio-sdk 2.0.21 升到 2.0.22，alignment_class 出现在 PromptsClient.subset_tasks 的显式形参里。"
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/label-studio-sdk/2.0.22/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.0.21 到 2.0.22 的变化

从 2.0.21 升到 2.0.22 时，先看 `label_studio_sdk.prompts.client.PromptsClient.subset_tasks` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `alignment_class`, `alignment_from_name`, `alignment_outcome`, `model_version`, `output_class`, `output_from_name`, `prediction_version_ids`

## 对照发行文件

对照对象是 `label_studio_sdk-2.0.21-py3-none-any.whl` 与 `label_studio_sdk-2.0.22-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.21-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
python inspect_ai_wheel.py "label_studio_sdk-2.0.22-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
```

[PyPI · 2.0.21 · 2026-05-04](https://pypi.org/project/label-studio-sdk/2.0.21/#files) · [PyPI · 2.0.22 · 2026-05-12](https://pypi.org/project/label-studio-sdk/2.0.22/#files)

## 在项目里做一次回归测试

保留一条在 2.0.21 下通过的 `subset_tasks` 调用，原样放到 2.0.22 里跑一遍。再按新签名给 `alignment_class` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`label_studio_sdk.prompts.client.PromptsClient.subset_tasks` 在 2.0.22 新增了 `alignment_class`，并给它留了默认值。我的第一条测试会沿用 2.0.21 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `label_studio_sdk.prompts.client.PromptsClient.subset_tasks` 的参数？从 2.0.21 升到 2.0.22 后，怎样用一次测试查明 `alignment_class` 是否仍由这一层决定？
