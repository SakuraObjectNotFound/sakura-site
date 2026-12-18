---
category: "technology"
weight: 18
title: "阿里 PageAgent：当网页开始接受自然语言指令"
description: "说一句话，网页就开始自己点按钮了。跟着 PageAgent 看看哪一步该停下来问你。"
byline: "阿里 PageAgent 贡献者 · 官方项目文档"
signal: "PageAgent · 网页交互与确认步骤"
sourceLabel: "阅读 PageAgent 官方文档"
sourceUrl: "https://alibaba.github.io/page-agent/docs/introduction/overview/"
sourceDate: "截至 2026-12-11"
readBasis: "依据官方概览和项目 README。文中的筛选场景是示例。"
authorNote: "我会先让它帮用户找到某个视图，或者填一个字段很多的筛选表单。这已经足够检验自然语言操作能不能在真实产品里省事。"
question: "表格筛选后只剩一行，页面顶部还写着“已选 36 项”。你希望助手在导出前读回哪几个数？"
publicDomain: false
---

## 从已经做好的页面开始

试着对报表页面说一句「显示过去一周导入失败的记录」。系统已经有日期选择器、状态筛选和应用按钮。自然语言入口可以帮用户设置筛选条件，再把查询结果留在页面上。用户随后还可以在熟悉的界面里检查和调整。

阿里的 [PageAgent 官方文档](https://alibaba.github.io/page-agent/docs/introduction/overview/)介绍了嵌入应用页面的智能体。[项目 README](https://github.com/alibaba/page-agent)说明，它的核心流程把 DOM 表示成文本供模型使用。项目也提供可选浏览器扩展，处理跨标签页的任务。

## 给查询和写入设置不同的停止点

筛选和整理报表可以直接给出预览。发布公告、删除记录则应该停在产品原有的确认步骤。无论点击来自用户还是智能体，后端都要执行同样的权限校验和参数验证。如果页面把模型生成的 HTML 或文本交给应用处理，要把它当作不可信输入。

## 拿用户熟悉的流程做对照

选三个常用任务，先记下用现有界面完成它们需要多久。测试智能体时，记录它是否找对控件、用户是否需要纠正结果，以及按钮移位或权限不足时会怎么做。演示成功之外，还要看失败时用户能不能从当前页面接着操作。

对已经有可靠接口的结构化操作，直接调用 API 也是合适的路径。站内的 [Spring AI 工具调用文章](/zh/blog/spring-ai-tool-calling-java/)提供了另一种接入方式，方便按具体操作选择。
