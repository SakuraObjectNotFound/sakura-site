---
title: "label-studio-sdk 2.0.22 · PromptsClient.subset_tasks 增加显式参数 alignment_class"
description: "对照 label-studio-sdk 的 2.0.21 和 2.0.22 两份 Python 发行文件，PromptsClient.subset_tasks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.21-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
python inspect_ai_wheel.py "label_studio_sdk-2.0.22-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
```

[PyPI · 2.0.21 · 2026-05-04](https://pypi.org/project/label-studio-sdk/2.0.21/#files) · [PyPI · 2.0.22 · 2026-05-12](https://pypi.org/project/label-studio-sdk/2.0.22/#files)

## 在项目里做一次回归测试

保留一条在 2.0.21 下通过的 `subset_tasks` 调用，原样放到 2.0.22 里跑一遍。再按新签名给 `alignment_class` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `alignment_class` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.0.22 调用 `subset_tasks` 时，省略 `alignment_class` 会取什么值？你准备拿哪一项结果和 2.0.21 对照？
