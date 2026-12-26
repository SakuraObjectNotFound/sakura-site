---
category: "technology"
weight: 99
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc8259.html"
sourceDate: "2026-12-22"
titleZh: "给 JSON 文档做一次可以复查的局部修改"
descriptionZh: "一个空框，一份补丁，三步修改。从 JSON Pointer 的斜线转义到 JSON Patch 的逐步结果，判断默认备注为什么又回来了。"
bylineZh: "objectnotfound"
signalZh: "RFC 8259 · RFC 6901 · RFC 6902 · RFC 7396 · RFC 8785 · RFC 9457"
sourceLabelZh: "对照文档 · RFC 8259"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "点了“留空”，没字。点了“恢复默认”，也没字。两个按钮都验完了，省事。等产品哪天把默认备注改成“请放门口”，我得挨家挨户去问，谁那天点的是哪个按钮？趁现在还记得，先翻翻保存下来的那份 JSON。"
questionZh: "从文中那份 note 为 \"window\" 的文档开始，各试一次。“留空”要求保留 note 键，值为 JSON null。“恢复默认”要求删掉这个键。两个按钮各该送什么 JSON Patch？换成 Merge Patch，哪一个做不到？"
titleEn: "Making a JSON edit a reviewer can reconstruct"
descriptionEn: "Use a key containing a slash to trace a JSON Patch through null, deletion and restoration. Compare the result with JSON Merge Patch."
bylineEn: "objectnotfound"
signalEn: "RFC 8259 · RFC 6901 · RFC 6902 · RFC 7396 · RFC 8785 · RFC 9457"
sourceLabelEn: "Reference · RFC 8259"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "I click “Leave blank.” Empty. I click “Use default.” Also empty. Two tests done in no time. Once the default changes to “Leave at the door,” do I go round knocking to find out who clicked which button? I think I’ll check the saved JSON while I still can."
questionEn: "Test each button on a fresh copy of the document with note set to \"window\". “Leave blank” must keep the note key with a JSON null value. “Use default” must remove the key. What JSON Patch would each button send? Which button can’t use Merge Patch alone?"
---
The note was cleared. The field looked empty after saving. Then the product gained a default note and some of those empty fields suddenly filled up. Look at the saved object.

In `{"a/b":{"note":"window"}}` the only outer key is literally `a/b`. A slash separates levels in a path, so a slash inside a name is written as `~1`. This kind of address is called a JSON Pointer. The note lives at `/a~1b/note`.

Read the JSON Patch below as a list of instructions. The `op` names an action, `path` says where, and `value` says what to put there. Removal needs no new value. Each operation starts with the result of the preceding one.

```json
[
  {"op":"replace","path":"/a~1b/note","value":null},
  {"op":"remove","path":"/a~1b/note"},
  {"op":"add","path":"/a~1b/note","value":"window"}
]
```

Cover the right column and write down the object under `a/b` after each operation.

| Step | Inner object |
| --- | --- |
| replace | `{"note":null}` |
| remove | `{}` |
| add | `{"note":"window"}` |

Suppose this product fills a default only when the key is absent. Render the object after each step. The first step leaves the field blank. The second shows the default. The third restores the old value because the patch explicitly writes `window` back. A deletion keeps no copy for you.

## Make the target unambiguous

<span id="case-100-rfc-6901"></span>

### RFC 6901 · JavaScript Object Notation (JSON) Pointer

Try both names in the same document. In `{"a/b":7,"a":{"b":9}}` the pointer `/a~1b` finds 7 in one step. The pointer `/a/b` looks up a and then b, giving 9. A literal tilde in a key is written as `~0`.

An empty pointer string selects the document. With an object at the root, a single slash selects the member with an empty name. Give that member a number to see the difference.

[RFC 6901 §4](https://www.rfc-editor.org/rfc/rfc6901.html#section-4)

<span id="case-099-rfc-8259"></span>

### RFC 8259 · The JavaScript Object Notation (JSON) Data Interchange Format

The specification recommends unique names; parsers differ in their handling of duplicates. Feed a saved fixture with two identical member names to the libraries used by your producer and consumer and document the accepted input contract.

A fixture containing two fields both named status can produce a last value, an error, or another library-defined result. Prefer recording the result each actual library produces over assuming the first parser's policy is universal.

Once an object becomes an ordinary map, evidence of a duplicate key may be gone. Capture positions while reading members to report a line number.

[RFC 8259 §4](https://www.rfc-editor.org/rfc/rfc8259.html#section-4)

## What null means in each patch format

<span id="case-101-rfc-6902"></span>

### RFC 6902 · JavaScript Object Notation (JSON) Patch

Removing one element from an array changes the indexes of later elements. Take a three-item reading list, remove the first item and replace a later one; write out the intermediate document before judging which path is correct.

Start with `["A", "B", "C"]`. After removing index 0 the document is `["B", "C"]`. Replacing index 1 now affects C. Writing these two intermediate lists is often enough to resolve a confusing patch review.

Switch to a four-item list. To remove the original elements at indices 1 and 3, remove 3 first. Removing 1 shifts the original 3 to index 2.

Now try an invalid second path in a single HTTP PATCH request. The server must reject the change as a whole, leaving the first operation uncommitted. For a library call on an object in memory, check the library’s failure behaviour separately.

[RFC 6902 §4](https://www.rfc-editor.org/rfc/rfc6902.html#section-4)

<span id="case-102-rfc-7396"></span>

### RFC 7396 · JSON Merge Patch

Arrays are replaced as values. Compare omitting a nickname field, supplying it as null and replacing a list of tags with a one-item array.

If `tags` initially holds `["tea", "books"]`, a patch giving `tags` the array `["books"]` leaves exactly that array. To preserve tea, the producer needs to include it in the replacement or choose a different update contract.

For a member that must remain present with a null value, use an explicit JSON Patch add operation to avoid merge patch deletion semantics.

[RFC 7396 §2](https://www.rfc-editor.org/rfc/rfc7396.html#section-2)

## Keep evidence of failures and of the final representation

<span id="case-104-rfc-9457"></span>

### RFC 9457 · Problem Details for HTTP APIs

Give a validation failure a stable type and localise the human explanation. A client can branch on the type while the user reads an explanation in their language.

For an expired invitation, keep one documented problem type and return language-specific detail. If multiple people report the incident, an instance reference or a separately documented support ID can help match a report to the correct occurrence.

Translate the explanation into English. A client matching a word in detail can lose the invitation error it recognised in Chinese.

[RFC 9457 §3](https://www.rfc-editor.org/rfc/rfc9457.html#section-3)

<span id="case-103-rfc-8785"></span>

### RFC 8785 · JSON Canonicalization Scheme (JCS)

Start with two objects whose member order differs, canonicalise them and compare the resulting bytes before hashing. Keep string content unchanged throughout.

Canonicalising objects with keys b then a and a then b should give the same property order. Two strings with different Unicode code-point sequences remain different inputs; canonical JSON does not silently normalise their text.

Canonicalisation orders object members while preserving array order. Swapping [1,2] for [2,1] should still change the bytes.

[RFC 8785 §3.2](https://www.rfc-editor.org/rfc/rfc8785.html#section-3.2)

If two devices read different notes after saving, compare the response versions. [Why a reader still sees yesterday’s article](/reading/field-publishing-cache/)
