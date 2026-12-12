---
title: "mistralai 2.10.1 · Evaluations.create_pipeline_config 增加显式参数 definitions"
description: "对照 mistralai 的 2.10.0 和 2.10.1 两份 Python 发行文件，Evaluations.create_pipeline_config 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/mistralai/2.10.1/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.10.0 到 2.10.1 的变化

从 2.10.0 升到 2.10.1 时，先看 `mistralai.client.evaluations.Evaluations.create_pipeline_config` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `definitions`
- 旧版单有的形参 · `definition`, `slug`, `group`
- 新增无默认值项 · `definitions`
- 旧版单有的无默认值项 · `definition`

## 对照发行文件

对照对象是 `mistralai-2.10.0-py3-none-any.whl` 与 `mistralai-2.10.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "mistralai-2.10.0-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
python inspect_ai_wheel.py "mistralai-2.10.1-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
```

[PyPI · 2.10.0 · 2026-09-09](https://pypi.org/project/mistralai/2.10.0/#files) · [PyPI · 2.10.1 · 2026-09-15](https://pypi.org/project/mistralai/2.10.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.10.0 上跑通过的 `create_pipeline_config` 调用。把原参数按 2.10.1 的签名绑定一次，查清 `definitions` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `definitions` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `definitions`？如果拿不到这个值，调用 `create_pipeline_config` 的流程应该在哪一步停下来？
