---
title: "llama-index-llms-google-genai 0.9.3 · utils.create_file_part 增加显式参数 display_name"
description: "对照 llama-index-llms-google-genai 的 0.9.2 和 0.9.3 两份 Python 发行文件，utils.create_file_part 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-13", "source": "https://pypi.org/project/llama-index-llms-google-genai/0.9.3/#files", "publisher": "llama-index-llms-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.9.2 到 0.9.3 的变化

从 0.9.2 升到 0.9.3 时，先看 `llama_index.llms.google_genai.utils.create_file_part` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `display_name`

## 对照发行文件

对照对象是 `llama_index_llms_google_genai-0.9.2-py3-none-any.whl` 与 `llama_index_llms_google_genai-0.9.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.9.2-py3-none-any.whl" "llama_index.llms.google_genai.utils.create_file_part"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.9.3-py3-none-any.whl" "llama_index.llms.google_genai.utils.create_file_part"
```

[PyPI · 0.9.2 · 2026-04-28](https://pypi.org/project/llama-index-llms-google-genai/0.9.2/#files) · [PyPI · 0.9.3 · 2026-05-13](https://pypi.org/project/llama-index-llms-google-genai/0.9.3/#files)

## 在项目里做一次回归测试

保留一条在 0.9.2 下通过的 `create_file_part` 调用，原样放到 0.9.3 里跑一遍。再按新签名给 `display_name` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`llama_index.llms.google_genai.utils.create_file_part` 在 0.9.3 新增了 `display_name`，并给它留了默认值。我的第一条测试会沿用 0.9.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.9.3 调用 `create_file_part` 时，省略 `display_name` 会取什么值？你准备拿哪一项结果和 0.9.2 对照？
