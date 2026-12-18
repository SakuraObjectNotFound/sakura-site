---
title: "Checking integer division when reviewing ONNX opset 26"
description: "Where does the leftover fraction go? Put integer division in ONNX 1.21.0 and Opset 26 through a little long division."
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://github.com/onnx/onnx/releases/tag/v1.21.0", "publisher": "onnx"}
tags: ["AI News", "onnx"]
featured: false
draft: false
summaryZh: "除不尽的时候，余下那一点去哪儿了？让 ONNX 1.21.0 的 Opset 26 做几道整数除法题。"
---

ONNX 1.21.0 raised the operator set to 26 on March 27. Its release records a correction to integer Div that uses truncation. Positive operands alone cannot distinguish truncation from flooring.

## Signed division

Use integer numerators [-7, 7, -7, 7] and denominators [3, -3, -3, 3]. Truncation towards zero gives [-2, -2, 2, 2]. Record the tensor type, declared opset and runtime version.

Divide −7 by 3. Truncation towards zero gives −2 and flooring gives −3. With positive 7 the two implementations agree on 2.

## Sources and further reading
- [2026-03-27 · onnx v1.21.0](https://github.com/onnx/onnx/releases/tag/v1.21.0)
- [Testing hybrid retrieval with a product identifier](/blog/ai-release-langchain4j-1-11-0/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
The four cases isolate sign handling. A floating-point division followed by a cast would exercise a different kernel.

## A question to consider
Which production count, offset or index can actually become negative?
