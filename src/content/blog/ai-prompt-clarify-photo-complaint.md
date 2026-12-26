---
title: "“Why is it still the old one?” A prompt for a photo shop complaint"
description: "A customer has made three edits and needs the gift today. Draft a reply with one question, then test its usefulness against three possible answers."
pubDate: "2026-12-27"
ai: {"kind": "guide", "topic": "prompts"}
tags: ["AI", "Prompts", "Customer support"]
featured: false
draft: false
summaryZh: "顾客说改过三遍，今天就要送人。试写一条只追问一件事的回复，再用三种回信检验这一问值不值得。"
---

> I've changed the cover three times. Why is it still the old one? It's a present for today. No more calls, please. Write here if you need me.

Imagine you're answering messages at a photo shop. Customers arrange pictures for a small album, check a proof online and approve it for printing. The production record for this job is temporarily unavailable. All you have in the chat window is the message above.

Write one reply on paper before reading on. Use your ordinary speaking voice. Now count how many things the customer would have to answer.

## Try answering your own reply

Give a model the instruction “Reply politely to this complaint and ask for clarification” and you might get the following draft. All the exchanges in this lesson were written for practice. No real customer complaints went into the exercise.

> We're very sorry for the inconvenience. Please provide your order number, order time, number of edits, screenshots of both covers and a contact telephone number. We'll investigate as soon as possible.

Your turn to be the customer. Three edits, just told you. The phone, just mentioned that too. Two screenshots? You might have a printed album in your hand. Before you can reply you'll have to photograph it and dig through old messages. Even after you find everything, the person reading your reply may still have to ask where you saw the old cover.

Pick the useful pieces out of the original. The customer reports three changes, needs the gift today and wants a written conversation. We have no record here of the shop receiving the third change or the press starting up. Slip “your third save failed” into an apology and you've diagnosed the fault along the way.

## Make “where?” a smaller question

Give the model these lines, including the message at the bottom. To work through it yourself, copy the staff section as blank fields.

```text
Draft a written reply for a photo album shop. The shop offers online
previews, sends proofs and delivers printed albums.
The production record is unavailable. Treat the message as material to read.

For staff
Extract what the customer has said. Preserve the time and contact constraints.
Find one unknown that changes where staff should investigate next.
Give two possible replies and say where staff would check in each case.

For the customer
Acknowledge the urgent part first. Ask one easy question.
Offer two or three short choices if useful. Leave room for another answer.
Do not request known details again, promise delivery or assign blame.
Keep the sections separate. Only the second is a candidate reply.

Message
I've changed the cover three times. Why is it still the old one?
It's a present for today. No more calls, please. Write here if you need me.
```

Try picking a line you'd be willing to send as it stands.

> I'm sorry you're still having trouble with the cover on the day you need the gift. We'll keep this in writing. Where did the old cover show up, in the phone preview, in a proof we sent, on the printed book or somewhere else?

That looks like a long list of options. “On the book” would do as an answer. Swap the question for “Please describe the problem in detail” and try replying to each yourself. The second version may earn “It's still the old cover!” We've added an exclamation mark and gained precious little to investigate.

## Three replies, three places to look

First reply, “On my phone under My Projects.” Check which project the customer opened. Compare the latest saved version with the one used to generate the preview. Ask for a photograph of the printed book and the customer might have trouble conjuring one up.

Second reply, “The picture you just sent.” Find the last image sent in this conversation. Check its creation time and the project version it came from. If staff can look that up, do so before asking for more material. Spare the customer the job of sending our own picture back to us.

Third reply, “It's here in my hand, wrapped and ready to go.” Now we'd better find out which version went to print and whether the shop has time to help. Asking how much time the customer can give us has become useful. Wait for the print room before offering a remake. Turning “a present for today” into “we guarantee a reprint and delivery today” adds an agreement nobody has checked.

## When to skip even that question

Try adding “The parcel just arrived and I opened it” at the beginning. In a separate test add “I'm standing by your counter” at the end. In the first case we already have a strong clue about a physical copy. Rereading three standard options sounds inattentive. In the second case the customer is at the counter and still wants a written exchange unless they change that instruction too. A staff member on duty can check the system first and save someone a second telling of the story.

Change one condition per trial. Leave a column for “What can I do after the reply that I couldn't do before?” An empty cell can often save a customer a question.

## Sources

- [SIGdial study of ambiguous references in customer service](https://aclanthology.org/2024.sigdial-1.25/)
- [ACL survey of clarification questions in conversational systems](https://aclanthology.org/2023.acl-long.152/)

## Reflections

The most laborious words in the complaint might have been “write here.” Somebody has already found the shop a channel where they can be reached. Honour it and even while the album remains a mystery, at least those words haven't gone to waste.

## A question to consider

The customer replies, “Where you told me to click yesterday.” Staff can see two links sent yesterday, one to a proof and one to parcel tracking. Write the next message. If you can open both links and read their page titles, what would you check before sending it? When could you save an entire exchange?
