---
title: "At nine the statement went out. At nine oh one it went out again."
description: "Trace a duplicate email back to a transactional outbox. Separate reruns, retries, requested resends and corrections, then rehearse a delivery whose outcome is unknown."
pubDate: "2026-12-27"
tags: ["Energy cloud", "Outbox", "Idempotency", "SQL"]
featured: false
draft: false
summaryZh: "从一封重复邮件追到事务发件箱。区分任务重跑、通知重试、主动补发和账单更正，演练一次最难判的“结果未知”。"
---

Two November statements sit in an inbox. Same subject, twelve pages apiece, identical amount. The first arrived at nine and the second at one minute past. The customer has one question. Do I have to pay twice?

Keep both simulated emails. Message count cannot establish how many payments are due. Equally, finding a single statement in the database cannot explain why someone was interrupted twice.

## Give four things separate numbers

The scope is site A, November, monthly operations reconciliation. Within that scope the statement has an identity, B11. Its first approved content is version 1. Sending that version to one confirmed recipient creates notification N7. The call to the mail interface gets attempt ID A1.

Those identifiers have different lifetimes. A scheduled job waking on two machines should recognise the same period and version. After a timeout, attempt A2 can still belong to N7. A reader who deleted the email and asks for another copy creates a fresh request referring to the old version. Corrected measurements that change the amount call for version 2 and a record of what it supersedes.

Deduplicate on month alone and only the first of twelve sites gets a statement. Deduplicate on the current time and every retry earns a fresh identity. When people discuss idempotency, I like to ask which thing should stay singular when we repeat the work.

## Put a failure between two lines

First save the statement and then queue the notification. Suppose the process exits just after committing the statement. Tomorrow the job sees an existing statement and goes back to sleep. The recipient has waited a day for an empty inbox.

Reverse the order. A fast reader follows the link before the statement commits. A rollback could leave the link broken next week. Changing the order cannot close the gap between two independent systems.

A transactional outbox stores the statement version and the intention to notify in one local database transaction. Both commit or both roll back. Assume a unique constraint on site, period, document kind and version. Enforce a unique combination of statement version ID, channel, recipient identity and business request ID for each notification. The version ID must identify a particular document, such as `B11 / version 1`. A bare 1 could also mean the first version of a different statement. The original request must have a stable identity across reruns. Start two workers together and inspect the tables. Expect one statement version and one outbox row. A separate process handles delivery.

## The hardest minute

| Time | Simulated event | What the sender knows |
| --- | --- | --- |
| 08:59 | B11 version 1 and N7 commit | Intent is durable |
| 09:00 | A1 reaches the provider, the response is lost | No definitive acknowledgement locally |
| 09:01 | A2 retries N7 | Another email is possible |
| 09:03 | A lookup returns a provider acceptance ID | We can reconcile acceptance, but cannot prove anyone read it |

This last stretch is beyond the outbox. Even a single worker can fail after the provider accepts a message and before the local success mark. A lease lets another worker reclaim stalled work. It also brings the risk of duplicates back.

If the provider explicitly supports idempotent requests, reuse the notification identity within its documented scope and retention period. If delivery status is queryable, reconcile the original request first. With neither facility, give uncertainty a state of its own. Decide when to review or retry within limits based on the cost of a mistake. A timeout does not prove failure. Marking success before making the call creates a different hole.

## Let a correction explain itself

Recovered measurements arrive in the afternoon. Keep version 1 traceable and retain the basis of the recalculation in version 2. Include the site, period, version and reason in the message. Direct authorised readers to the current version. An old link should explain that the document was superseded. Rehearse this with a fake inbox recording requests. Leave real customers out of the exercise.

Check three outcomes. Rerunning a schedule leaves one statement. A lost acknowledgement leaves two attempts traceable to one notification. A requested resend is distinguishable from a financial correction. AWS guidance on the transactional outbox also discusses duplicate delivery and idempotent consumers. Verify separately what the chosen mail channel actually promises.

## Sources

- [AWS Prescriptive Guidance · Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)

## Reflections

The first thing I look for in a job log is often the green success line. From the recipient’s chair, two green lines in quick succession can be alarming. If I get one extra line on a statement, I want it to explain why you are receiving it again.

## A question to consider

A reader asks for version 1 after version 2 has taken effect. Should the system automatically send the latest version? How could an archivist and someone who only wants the current amount both get the right document?
