---
title: "Changing a Gemini brief halfway through a conversation"
description: "Trace three editing turns through the Gemini Interactions API. See how a new length limit interacts with an earlier instruction about quotations."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"guide","topic":"connections"}
tags: ["Applied AI","Gemini API","Interactions API"]
featured: false
draft: false
summaryZh: "用三个编辑回合练习 system_input，跟踪字数、引语和对话分支，检查新规则到底从哪里生效。"
---
A campus story written for a web banner now has to fit a phone notification. The editor cuts the headline allowance from ten words to six. The librarian’s quote still has to survive intact. Where should the change go in a conversation already in progress?

On 3 December, Google described [mid-conversation instructions in the Gemini Interactions API](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/). A `system_input` step adds a system-level requirement to an existing conversation. Keeping the top-level instruction stable lets the service reuse the earlier prompt prefix.

## Give the change a place in the history

Use a fictional library announcement. The building will stay open late on Friday. The librarian says, “We close at nine this Friday.” In the first turn, put the rule about direct quotations in `system_instruction`, supply the facts and save the response ID.

In turn two, the application adds a headline limit. This excerpt shows the fields that connect the turns. Keep the model from the first request and substitute its actual response ID.

```json
{
  "previous_interaction_id": "REPLACE_WITH_TURN_1_ID",
  "system_instruction": "Preserve direct quotations exactly.",
  "input": [
    {
      "type": "system_input",
      "content": [{"type": "text", "text": "Limit the headline to six words."}]
    },
    {
      "type": "user_input",
      "content": [{"type": "text", "text": "Write a headline and a one-sentence lead for the same story. Include the librarian's full quotation in the lead."}]
    }
  ]
}
```

The `system_input` step immediately precedes `user_input`. Keeping the editorial rule separate makes the exchange easier to replay. The application constructs system steps. Text from a reader’s input box always goes into a user step.

## Test the branch in the third turn

Attach “Make it friendlier” to the second response ID. Both the six-word limit and the quotation rule should still hold. **Library stays open late Friday** is a five-word headline that fits. The six-word **Library stays open late this Friday** also fits. A complete lead could read **The librarian said, “We close at nine this Friday.”** Check the words inside the quotation marks against the source. Replacing nine with 9 keeps the meaning but fails the exact quotation rule. Keep a boundary case too. **The library stays open late this Friday** uses seven words. Reject it even though the fact is correct.

Now attach the same follow-up directly to the first response. That branch lacks the new limit. Both answers might happen to contain five words. Retrieve the interaction history and inspect the parent IDs and step order to establish which instructions reached each branch.

## Keep an editorial record

For a four-word limit, add another system step. Google says a newer conflicting instruction takes precedence while rules about other subjects remain active. Log the parent ID, word limit, actual count and quotation check for each turn. Agree on a counting rule for hyphenated words before testing.

## Reflection

Five words in the headline? In it goes. Seven? Back it comes. Two correct calls, but the editor can’t go home yet. I’ve been saving a six-word headline for whoever read “at most” as “fewer than”.

## A question to consider

Turn three caps headlines at four words. The headline reads “Library open late Friday” and the lead quotes the librarian, “We close at nine this Friday.” An editor underlines the quotation and writes “Two words over.” How do you reply?
