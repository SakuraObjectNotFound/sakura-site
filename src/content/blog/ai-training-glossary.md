---
title: "One Chinese verb, two buttons. Building a glossary for AI translation"
description: "Build a glossary for a bilingual workshop. Test six instructions against two buttons in a fictional editor, then see what a redesign breaks."
pubDate: "2026-12-27"
ai: {"kind": "handbook"}
tags: ["AI", "Translation", "Training"]
featured: false
draft: false
summaryZh: "给一份双语培训讲义做术语表。用虚构后台的两个按钮、六条短句和一次界面改版，检查译文能不能带学员走到正确位置。"
---

Before you 发布 the lesson, 发布 this version to the preview area.

The Chinese verb can mean putting something out for people to see. An instructor standing by the projector can get away with using it twice. First she points left, then right. Now turn her notes into a self-study guide for an English interface with two buttons.

|Left|Right|
|---|---|
|Send to Preview|Publish|

Imagine a translation assistant eager to keep terminology consistent. It hands back “Before publishing, publish this version to the preview area.” A model of consistency. Ask someone who missed the class to point to the first button they would press.

## Ask the instructor to put her hands down

In this fictional course editor, the Chinese button on the left reads 送往预览. Only course editors can see the draft it produces. The button on the right, 发布, makes the lesson available to every student. The instructor calls both actions 发布. Getting one expression right in the source saves a guess in the translation.

Split the instruction in two. Click **Send to Preview** and check that the images open. After confirming, click **Publish**. Give the Chinese guide the same treatment, right down to the labels that actually appear on screen. Ask the instructor whether a broken image blocks publication. That's a course policy decision. A translator who slips in a forceful “never” has made it for the department.

Get a copy of the target-language software before building a glossary. A screenshot from the same release will do in a pinch. Mark the date, language and account role. Students could go their entire lives without seeing the button an administrator sees. Here's the working sheet for this course. The IDs let the two editors refer to the same entry.

|ID|Chinese and usage|English|Check against|
|---|---|---|---|
|C01|送往预览, control|Send to Preview|Left button in editor, preserve case|
|C02|发布, control|Publish|Right button in editor, makes lesson visible to learners|
|C03|发布说明, document title|Release notes|Heading on help page|
|C04|发布于周三, ordinary prose|went live on Wednesday|The timing matters, wording can vary|

Even the shorthand for left and right in the working notes needs a second look. In Chinese, 左键 and 右键 could easily mean the left and right mouse buttons. Spell out “the button on the left of the screen” before someone tries a right-click.

## Keep a phrase that leads translators astray

Put 发布说明, the title of a document, next to 发布说明文件. That longer phrase in isolation might name a release notes file. It could equally be an order to publish an instruction sheet. Keep a counterexample in the working sheet. Tell the translator to look back a page to see whether the text is a heading or a step. If that page is missing, ask the instructor.

Some tools take term pairs. Google Cloud Translation Advanced, for instance, documents case-sensitive matching by default, an option to ignore case across a glossary and certain stopwords for which entries are ignored. Keep account roles, screenshots and counterexamples separately. For a first trial, export phrases from the first three rows where the intended sense is clear and try them on the corresponding pages. Keep the fourth in an example sentence. With a chat assistant, distinguish controls from ordinary prose in the instructions too, and ask for a list of ambiguous passages.

Isolate 说明 in the third row and an assistant might suggest “instructions.” Bring up the help contents and you can see a dated list of changes for each release. Students need the release history. Record the relevant chapter when approving the term. If a new version moves that page from Help into Settings, the reviewer preparing the next workshop can distinguish a relocated menu item from an entirely new document.

## Take away the mouse and hand out six slips

Give a second editor a picture of the English screen. Print each instruction on a separate slip. Ask them to circle a button or mark “read a document,” “no click” or “ask about the source.” Imagine this paper test.

|Source|Trial translation|Editor's action|
|---|---|---|
|送往预览|Send to Preview|Circle left|
|点发布|Click Publish|Circle right|
|阅读发布说明|Read the Release notes|Read a document|
|课程发布于周三|The course went live on Wednesday.|No click|
|仅有“发布说明文件”|Publish the instructions.|Circle right|
|仅送往预览|Publish for preview only.|Circle right|

The first four slips work. The fifth should have prompted a question. The sixth could put a draft in front of students. After revising, keep all six and add fresh sentences from the next lesson that nobody used during editing.

Then a redesign renames the left button “Create preview link.” Outside reviewers with the link can now read drafts too. The term ID will help you track down every old label. Searching for that label won't find the sentence “Only course editors can see the draft.” Follow the change in permissions back to the chapter on preparing course materials.

## Sources

- [Google Cloud Translation Advanced, Creating and using glossaries](https://docs.cloud.google.com/translate/docs/advanced/glossary)

## Reflections

The instructor's pointing finger did an extraordinary amount of writing for that guide. I'd like to sit her in the back row with the projector on and let a new student read the instructions aloud. Every time her hand starts to go up, make a pencil mark.

## A question to consider

The students' interface is entirely in Chinese. The class is taught in English and the final exercise involves searching the help pages in English. How would you write the first and fifth mentions of 送往预览? Which words would you always keep beside the screenshot?
