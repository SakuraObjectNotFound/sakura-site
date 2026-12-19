---
title: "When a user quotes a control token in a chat template"
description: "Place a chat control token in ordinary quoted text and keep its token sequence as an upgrade fixture."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: "2026-12-19"
tags: ["AI News", "transformers"]
featured: false
draft: false
summaryZh: "把聊天模板的控制标记放进普通引文，保存词元序列以便跨版本比较。"
---

Suppose a customer quotes a special token in a chat message. Does it remain visible text or unexpectedly start a new turn? Render the same conversation with one tokenizer configuration on both sides of the Transformers 5.25.1 update. [huggingface/transformers v5.25.1 · 2026-12-02](https://github.com/huggingface/transformers/releases/tag/v5.25.1)

## A control token inside quoted text

Pin a local tokenizer revision and choose one control marker from its own configuration. Prepare a plain sentence and another that quotes the marker as text. Submit each as a single user message to the same template and inspect rendered text and token IDs. Record the expectation for the sanitization setting your application uses. A separate two-message fixture gives you a reference for a genuine message boundary.

## Reflections

Two strings may both display angle brackets while only one contains a special token ID. Keeping the ID sequence in the fixture makes that distinction inspectable.

## A question to consider

When the template changes and the tokenizer stays fixed, which saved expectation deserves another look?
