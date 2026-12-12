---
title: "trl 1.1.0 · chat_template_utils.parse_response 增加显式参数 tokenizer_or_processor"
description: "对照 trl 的 1.0.0 和 1.1.0 两份 Python 发行文件，chat_template_utils.parse_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-12", "source": "https://pypi.org/project/trl/1.1.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.0 到 1.1.0 的变化

从 1.0.0 升到 1.1.0 时，先看 `trl.chat_template_utils.parse_response` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tokenizer_or_processor`
- 旧版单有的形参 · `tokenizer`
- 新增无默认值项 · `tokenizer_or_processor`
- 旧版单有的无默认值项 · `tokenizer`

## 对照发行文件

对照对象是 `trl-1.0.0-py3-none-any.whl` 与 `trl-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "trl-1.0.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.1.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.0.0 · 2026-03-30](https://pypi.org/project/trl/1.0.0/#files) · [PyPI · 1.1.0 · 2026-04-12](https://pypi.org/project/trl/1.1.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.0.0 上跑通过的 `parse_response` 调用。把原参数按 1.1.0 的签名绑定一次，查清 `tokenizer_or_processor` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `tokenizer_or_processor` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `tokenizer_or_processor`？如果拿不到这个值，调用 `parse_response` 的流程应该在哪一步停下来？
