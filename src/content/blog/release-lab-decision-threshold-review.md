---
title: "A review band for probabilistic routing"
description: "Give an indecisive classifier a human review desk. LangChain4j 1.21.0 introduced the experimental DecisionModel for typed answers with probabilities. Routing a support ticket also requires deciding which mistakes are acceptable."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "分类器答得犹犹豫豫，替它留一把人工复核的椅子。LangChain4j 1.21.0 公布了实验性的 DecisionModel，可以返回类型化答案与概率。是否把一条客服请求直接路由出去，还取决于你愿意承担哪种误分。"
---

LangChain4j 1.21.0 introduced the experimental DecisionModel for typed answers with probabilities. Routing a support ticket also requires deciding which mistakes are acceptable. [langchain4j/langchain4j 1.21.0 · 2026-10-02](https://github.com/langchain4j/langchain4j/releases/tag/1.21.0)

## Try it in your project

Split labelled requests into separate calibration and check sets. On the calibration set, group by confidence and count both examples and mistakes in every band. Pick a threshold for review. On the untouched set, count automatic routes, incorrect automatic routes and cases sent to a person. Saved probabilities are sufficient for this exercise.

## Reflections

Nine out of ten and nine hundred out of a thousand can both appear as a bright 90% in a dashboard. Keeping the denominator beside it changes how much weight the reader can give it.

## A question to consider

With capacity for twenty reviews a day, how would you reserve attention for rare categories?
