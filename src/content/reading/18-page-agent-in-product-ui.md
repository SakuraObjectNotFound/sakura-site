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
authorNoteEn: "I meant to test the agent on “the past week”. Then I tripped over “these”. With one row on screen, “Export these” came out so easily. I looked up at the toolbar. “36 selected.” Could I have that last sentence back, please?"
authorNoteZh: "本来想考考助手认不认得“过去一周”，结果我先栽在“这些”两个字上。表里就一行，“导出这些”说得多顺口。抬头一看，工具栏上明明白白写着“已选 36 项”。劳驾，刚才那句让我重说。"
questionEn: "The user wants only the unticked row on screen and wants to keep the earlier selection across several pages. Export works on ticked rows. The agent can see the total but can’t tell which rows were ticked on the other pages. Is a note saying “36” enough to risk clearing the selection?"
questionZh: "眼前这一行没勾过。用户只要它，又要保住先前跨页选的 36 项。导出按钮只认勾选，助手能看见总数，却读不到另外几页选了什么。光记下“36”，它敢清空重选吗？"
publicDomain: false
---
## A setting where the interface already exists

You’ve ticked 36 items across several pages of an import log. Now you ask a web assistant to show the failed imports from the past week. It sets the dates, selects “Failed” and clicks Apply. One row remains.

The [PageAgent repository](https://github.com/alibaba/page-agent) explains how the assistant finds its way around a page. Browsers have a structured representation of the page, including buttons and input fields, called the DOM. The software turns relevant parts into text the model can use to choose controls and fill in dates. For work across tabs, check what the browser extension supports.

## Give read and write actions different stopping points

Now say “Export these.” Look up at the toolbar. If it still says “36 selected,” should the assistant give you the one visible row or the 36 items you chose earlier?

This is a made-up example. Whether a filter preserves selections depends on the table. Test it by comparing the request, the visible row count and the selected count. If the scope is unclear, leave the selections intact and ask.

Keep the product’s existing confirmation step for actions such as publishing notices or deleting records. The server still needs to validate permissions and parameters. Treat model-generated text and HTML as untrusted input.

## Test it on a workflow that people already know

Do the job by hand. Restore the same selection and try again with the assistant. Which records did each run export? Timing alone could give first prize to the one that delivered the wrong file.

Finally try an account without export permission. After the refusal, can the user still see the filters and selections? Where can they pick up the task? For operations with clear parameters and a reliable API, compare the direct approach in the [Spring AI tool-calling article](/blog/spring-ai-tool-calling-java/).
