---
title: "When a user quotes a control token in a chat template"
description: "A quoted control token wants to run the conversation. Transformers 5.25.1 fixed handling of tokenizer-configured control-token sanitization in chat templates. A user quoting a token name from documentation makes a small regression fixture."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI News", "transformers"]
featured: false
draft: false
summaryZh: "文档里引用的一条指令，怎么读着读着就成真了？Transformers 5.25.1 修复了聊天模板对分词器控制标记清理设置的处理。把文档中的一个标记名放进用户引文，就能构造一个小型回归样本。"
---

Transformers 5.25.1 fixed handling of tokenizer-configured control-token sanitization in chat templates. A user quoting a token name from documentation makes a small regression fixture. [huggingface/transformers v5.25.1 · 2026-12-02](https://github.com/huggingface/transformers/releases/tag/v5.25.1)

## Try it in your project

Pin a local tokenizer revision and choose one control marker from its own configuration. Prepare a plain sentence and another that quotes the marker as text. Submit each as a single user message to the same template and inspect rendered text and token IDs. Record the expectation for the sanitization setting your application uses. A separate two-message fixture gives you a reference for a genuine message boundary.

## Reflections

Two strings may both display angle brackets while only one contains a special token ID. Keeping the ID sequence in the fixture makes that distinction inspectable.

## A question to consider

When the template changes and the tokenizer stays fixed, which saved expectation deserves another look?
