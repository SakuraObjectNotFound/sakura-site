---
title: "给带概率的分类结果留出人工复核区"
description: "LangChain4j 1.21.0 公布了实验性的 DecisionModel，可以返回类型化答案与概率。是否把一条客服请求直接路由出去，还取决于你愿意承担哪种误分。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-10-03，本站首次发布于 2026-12-12。

LangChain4j 1.21.0 公布了实验性的 DecisionModel，可以返回类型化答案与概率。是否把一条客服请求直接路由出去，还取决于你愿意承担哪种误分。 [langchain4j/langchain4j 1.21.0 · 2026-10-02](https://github.com/langchain4j/langchain4j/releases/tag/1.21.0)

## 在项目里验证

从已经人工标注的请求中分出互不重叠的校准集和检查集。在校准集里按置信度分段，数清每段的样本数和判错数。先选一个人工复核门槛，再到检查集统计自动处理数、其中的错分数和留给人工的数量。文中门槛练习用预先记录的概率即可完成。

## 读后有感

十个样本里的九成和一千个样本里的九成，在报表上可能都是一个亮眼的 90%。把分母留在旁边，读者才知道该相信到什么程度。

## 思考

如果只能每天复核二十条，你会怎样把人工精力分给罕见类别？
