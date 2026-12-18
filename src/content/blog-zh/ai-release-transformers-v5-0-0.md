---
title: "第一次给 Transformers 5 做分词回归"
description: "服务还活着，分词却可能换了切法。升级 Transformers 5 后，把熟悉的句子再送进去数一次。"
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-01-26", "source": "https://github.com/huggingface/transformers/releases/tag/v5.0.0", "publisher": "transformers"}
tags: ["AI News", "transformers"]
featured: false
draft: false
---

1 月 26 日发布的 5.0.0 调整了分词和权重加载接口。一套仍能启动的服务，有可能已经把相同文字切成另一串输入 ID。

## 句末加一个空格

保留一个带组合重音的词、一段中英混排和一个末尾带空格的句子。固定模型修订号，分别保存旧环境和新环境的 input_ids、attention_mask、特殊 token 与解码后的文本。

加入一个末尾带空格的短句。把词元 ID 和解码后的字符串都留下，便能区分分词变化和显示时清理空白。

## 资料与延伸阅读
- [2026-01-26 · transformers v5.0.0](https://github.com/huggingface/transformers/releases/tag/v5.0.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
如果 ID 不同而解码文本相同，仍要比较截断位置。最大长度附近的一枚额外 token 可以挤掉真正的问题。

## 思考
哪一条生产输入最容易同时触发 Unicode 规范化和截断？
