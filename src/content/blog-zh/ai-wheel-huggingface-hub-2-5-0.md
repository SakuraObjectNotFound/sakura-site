---
title: "huggingface-hub 2.5.0 · HfApi.update_webhook 必填参数调整为包含 watched"
description: "对照 huggingface-hub 的 2.4.0 和 2.5.0 两份 Python 发行文件，HfApi.update_webhook 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/huggingface-hub/2.5.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.4.0 到 2.5.0 的变化

从 2.4.0 升到 2.5.0 时，先看 `huggingface_hub.hf_api.HfApi.update_webhook` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增无默认值项 · `watched`, `domains`

## 对照发行文件

对照对象是 `huggingface_hub-2.4.0-py3-none-any.whl` 与 `huggingface_hub-2.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "huggingface_hub-2.4.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
```

[PyPI · 2.4.0 · 2026-10-29](https://pypi.org/project/huggingface-hub/2.4.0/#files) · [PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.4.0 上跑通过的 `update_webhook` 调用。把原参数按 2.5.0 的签名绑定一次，查清 `watched` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `watched` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `watched`？如果拿不到这个值，调用 `update_webhook` 的流程应该在哪一步停下来？
