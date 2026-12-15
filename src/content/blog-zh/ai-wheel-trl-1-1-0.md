---
title: "trl 1.1.0 · chat_template_utils.parse_response 增加显式参数 tokenizer_or_processor"
description: "新版把名字写在明处了，旧代码传过它吗？trl 1.0.0 → 1.1.0，chat_template_utils.parse_response 新增显式参数 tokenizer_or_processor。"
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

```shell
python inspect_ai_wheel.py "trl-1.0.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.1.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.0.0 · 2026-03-30](https://pypi.org/project/trl/1.0.0/#files) · [PyPI · 1.1.0 · 2026-04-12](https://pypi.org/project/trl/1.1.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.0.0 上跑通过的 `parse_response` 调用。把原参数按 1.1.0 的签名绑定一次，查清 `tokenizer_or_processor` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`trl.chat_template_utils.parse_response` 在 1.1.0 要求提供 `tokenizer_or_processor`，而 1.0.0 里的 `tokenizer` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `trl.chat_template_utils.parse_response` 的参数？从 1.0.0 升到 1.1.0 后，怎样用一次测试查明 `tokenizer_or_processor` 是否仍由这一层决定？
