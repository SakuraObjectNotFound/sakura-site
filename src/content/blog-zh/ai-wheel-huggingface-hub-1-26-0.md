---
title: "huggingface-hub 1.26.0 · HfApi.run_job 增加显式参数 resource_group_id"
description: "对照 huggingface-hub 的 1.25.1 和 1.26.0 两份 Python 发行文件，HfApi.run_job 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/huggingface-hub/1.26.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.25.1 到 1.26.0 的变化

从 1.25.1 升到 1.26.0 时，先看 `huggingface_hub.hf_api.HfApi.run_job` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `resource_group_id`

## 对照发行文件

对照对象是 `huggingface_hub-1.25.1-py3-none-any.whl` 与 `huggingface_hub-1.26.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "huggingface_hub-1.25.1-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-1.26.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 1.25.1 · 2026-07-27](https://pypi.org/project/huggingface-hub/1.25.1/#files) · [PyPI · 1.26.0 · 2026-07-30](https://pypi.org/project/huggingface-hub/1.26.0/#files)

## 在项目里做一次回归测试

保留一条在 1.25.1 下通过的 `run_job` 调用，原样放到 1.26.0 里跑一遍。再按新签名给 `resource_group_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `resource_group_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.26.0 调用 `run_job` 时，省略 `resource_group_id` 会取什么值？你准备拿哪一项结果和 1.25.1 对照？
