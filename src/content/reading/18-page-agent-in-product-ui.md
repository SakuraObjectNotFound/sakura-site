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
sourceLabelEn: "Read the PageAgent repository"
sourceLabelZh: "查看 PageAgent 官方仓库"
sourceUrl: "https://github.com/alibaba/page-agent"
sourceDate: "2026-12-11 · reviewed"
readBasisEn: "Capabilities are checked against Alibaba’s PageAgent repository. The report filter is our own example."
readBasisZh: "据阿里 PageAgent 官方仓库核对功能范围。报表筛选为本站设计的例子。"
authorNoteEn: "Say a single instruction narrows a week’s worth of failed imports to one row. I’m about to applaud when I notice “36 selected.” I could easily have left those boxes ticked on the previous page myself. The agent is quicker at clicking. Can it spot that 36 a second before I do?"
authorNoteZh: "假设一句话就把整周的导入失败记录筛成了一行。我正想夸它，抬头看见“已选 36 项”。换我自己点，没准也忘了上一页还打着勾。它比我点得快，能不能也早我一秒看见那个 36？"
questionEn: "The user says “Export these.” One row is visible, but the toolbar says “36 selected.” Before changing any checkboxes, what one question could the agent ask to find out which rows the user wants?"
questionZh: "用户说“把这些导出来”，眼前只看得见一行，工具栏却显示选了 36 项。先不动那些勾，助手该怎么问一句，才能弄清用户要哪几行？"
publicDomain: false
---

## A setting where the interface already exists

Picture asking a reporting page to show failed imports from the past seven days. The product already has a date selector, a status filter and an Apply button. A natural-language layer could set those controls and leave the resulting query visible. The person still has the familiar page to inspect and adjust.

The [PageAgent repository](https://github.com/alibaba/page-agent) explains how the application describes its controls to a model using text derived from the DOM. For a workflow that crosses tabs, check the capabilities of the optional browser extension as well.

## Give read and write actions different stopping points

Searching and arranging a report can produce a preview right away. Publishing an announcement or deleting a record should end at the same confirmation step the product normally requires. On the server, enforce the same authorization and validation whether a person clicked the control or the agent did. If the page sends HTML or text from a model back to the application, treat it as untrusted input.

## Test it on a workflow that people already know

Pick three tasks and record their completion time with the existing interface. For each agent run, note whether it selected the intended control, whether the user had to correct the result, and what it does when a button moves or a permission is missing. The failure mode matters as much as a successful demo: a user should be able to continue from the visible page.

An explicit API still makes sense for structured operations that already have a reliable endpoint. The [Spring AI tool-calling article](/blog/spring-ai-tool-calling-java/) provides a useful comparison for teams deciding which path fits a particular action.
