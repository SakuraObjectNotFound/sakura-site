---
category: "technology"
weight: 18
titleEn: "PageAgent: Giving a Web Page a Natural-Language Interface"
titleZh: "阿里 PageAgent：当网页开始接受自然语言指令"
descriptionEn: "One sentence gets the page clicking. Follow PageAgent to the moment it should stop and ask you."
descriptionZh: "说一句话，网页就开始自己点按钮了。跟着 PageAgent 看看哪一步该停下来问你。"
bylineEn: "Alibaba PageAgent contributors · official project documentation"
bylineZh: "阿里 PageAgent 贡献者 · 官方项目文档"
signalEn: "PageAgent · web interactions and confirmation"
signalZh: "PageAgent · 网页交互与确认步骤"
sourceLabelEn: "Read the official PageAgent documentation"
sourceLabelZh: "阅读 PageAgent 官方文档"
sourceUrl: "https://alibaba.github.io/page-agent/docs/introduction/overview/"
sourceDate: "2026-12-11 · reviewed"
readBasisEn: "Based on the official overview and project README; the example workflow is illustrative."
readBasisZh: "依据官方概览和项目 README。文中的筛选场景是示例。"
authorNoteEn: "I'd start with an agent that can help somebody find a view or fill in a long filter form. That is enough to test whether natural-language control saves effort in a real product."
authorNoteZh: "我会先让它帮用户找到某个视图，或者填一个字段很多的筛选表单。这已经足够检验自然语言操作能不能在真实产品里省事。"
questionEn: "A filter leaves one visible row while the toolbar says “36 selected”. Which counts should the assistant read back before export?"
questionZh: "表格筛选后只剩一行，页面顶部还写着“已选 36 项”。你希望助手在导出前读回哪几个数？"
publicDomain: false
---

## A setting where the interface already exists

Picture asking a reporting page to show last week's failed imports. The product already has a date selector, a status filter and an Apply button. A natural-language layer could set those controls and leave the resulting query visible. The person still has the familiar page to inspect and adjust.

Alibaba's [PageAgent documentation](https://alibaba.github.io/page-agent/docs/introduction/overview/) describes an agent embedded in the application page. The [project README](https://github.com/alibaba/page-agent) says it represents the DOM as text for its core flow. The project also offers an optional browser extension for workflows that span tabs.

## Give read and write actions different stopping points

Searching and arranging a report can produce a preview right away. Publishing an announcement or deleting a record should end at the same confirmation step the product normally requires. On the server, enforce the same authorization and validation whether a person clicked the control or the agent did. If the page sends HTML or text from a model back to the application, treat it as untrusted input.

## Test it on a workflow that people already know

Pick three tasks and record their completion time with the existing interface. For each agent run, note whether it selected the intended control, whether the user had to correct the result, and what it does when a button moves or a permission is missing. The failure mode matters as much as a successful demo: a user should be able to continue from the visible page.

An explicit API still makes sense for structured operations that already have a reliable endpoint. The [Spring AI tool-calling article](/blog/spring-ai-tool-calling-java/) provides a useful comparison for teams deciding which path fits a particular action.
