---
title: "Three agents, three repositories. Which change ships first?"
description: "Plan a field rename in four deployments, identify stranded clients after each change and rehearse a rollback."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"roles"}
tags: ["Role Skills","Engineering","Agents","API design"]
featured: false
draft: false
summaryZh: "把接口字段改名拆成四次部署。检查每一步还有哪些客户端读不到所需字段，并演练一次回退。"
---

An order API is renaming `id` to `code`. The website and a nightly batch job each live in their own repository. Three assistants have submitted changes. Every repository has green unit tests. You own the release decision.

[iFood’s engineering account](https://openai.com/business/customer-stories/ifood) describes delegating work across repositories to remote agents. [Google’s overview](https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/) also covers planning, execution and testing across repositories. At the scale of three repositories, an interviewer can ask a candidate to explain every intermediate state.

## Who fell between the tests?

The API initially returns the old field and both clients read it. Ship the web change first and the browser asks for a missing code. Remove id from the API first and both old clients lose a required field.

Make three lists on paper. The `api` list shows what the service supplies. The `web` and `batch` lists show what each client needs. In the code these are sets. Here `<=` asks whether everything on the left is included on the right. If the web page needs `code` and the service offers only `id`, the check lists the page as incompatible. Assume extra fields are accepted and both names carry the same value.

Save as `repo_wave.py` and run `python repo_wave.py`.

```python
before = {"api": {"id"}, "web": {"id"}, "batch": {"id"}}
after = {"api": {"code"}, "web": {"code"}, "batch": {"code"}}

def check(state):
    return sorted(name for name in ("batch", "web")
                  if not state[name] <= state["api"])

for bridge in (False, True):
    state = before.copy()
    if bridge:
        state["api"] = {"id", "code"}
    for name in ("web", "batch", "api"):
        state[name] = after[name]
        print(bridge, name, check(state))
```

Start with `False api []`. The flag says the rollout skipped the bridge. The empty list says no client is missing a field at that point. Look two lines up. The web release breaks web alone. The batch release leaves both batch and web missing a field. Only the API release clears the list. Two incompatible states precede the green finish. The second run makes the service supply both names first. It upgrades the website and the batch job before withdrawing the old name. Every check should return an empty list.

## Add four rows to the release plan

| Order | Change | Evidence to collect |
| --- | --- | --- |
| 1 | Supply id and code | Values match on a sample order and old clients accept the extra field |
| 2 | Switch the website to code | Open an order with each frontend version |
| 3 | Switch the batch job to code | Observe a full scheduled run and reconcile the output |
| 4 | Retire id | Old clients and replay jobs have cleared the rollback window |

To simulate a rollback, append two unindented lines at the end of the file, `state["web"] = before["web"]` followed by `print(check(state))`. Run it again. The final line now reads `['web']`. Restore the dual-field service before switching back to the old web page.

## Who can call the work complete?

Each assistant can deliver its own patch and tests. The release owner also needs a version list spanning all three repositories, with dependencies, reviewers and stop conditions. Keep step three pending until the nightly job runs. The set model checks field presence. Real response samples must establish type, meaning and null behaviour.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `repo_wave.py`

## Reflection

The old `id` field sat idle all day. I nearly signed its retirement papers. Then I remembered the night shift. Once the batch job has read the orders, we can check whether it used `id` or `code`. The paperwork can wait till morning.

## A question to consider

Last night’s job read `code`. This morning a replay is scheduled for tonight using last month’s program, which reads only `id`. The API still returns both. What condition belongs beside “Retire `id`” on the release sheet?
