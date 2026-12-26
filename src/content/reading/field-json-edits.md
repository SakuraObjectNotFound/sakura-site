---
category: "technology"
weight: 99
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc8259.html"
sourceDate: "2026-12-22"
titleZh: "给 JSON 文档做一次可以复查的局部修改"
descriptionZh: "从重名字段和路径转义读到两种补丁语义与错误报告。"
bylineZh: "objectnotfound"
signalZh: "RFC 8259 · RFC 6901 · RFC 6902 · RFC 7396 · RFC 8785 · RFC 9457"
sourceLabelZh: "对照文档 · RFC 8259"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "把备注清空，按保存，再打开还是个空框，验收似乎结束了。可我连“这个字段还在吗”都答不上来。要让自己记住 空值 和删掉的区别，最省事的办法恐怕是替接班的人写一句，这个空框下次该不该自动填回旧值。"
questionZh: "用户删光备注按了保存，系统又有一条默认备注。下次打开要继续留白，还是恢复默认值？你打算让接口怎样表达这个选择？"
titleEn: "Making a JSON edit a reviewer can reconstruct"
descriptionEn: "Compare duplicate keys, path escapes, two patch formats and error reports."
bylineEn: "objectnotfound"
signalEn: "RFC 8259 · RFC 6901 · RFC 6902 · RFC 7396 · RFC 8785 · RFC 9457"
sourceLabelEn: "Reference · RFC 8259"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "Clear the note, save, reopen. An empty box. Test passed? I can’t even tell whether the field is still there. To keep null and deletion straight I’d make myself write one sentence for the next developer. Should that box fill itself again the next time the form opens?"
questionEn: "There’s a default note. A user clears the box and saves. Should the form stay blank next time or bring back the default, and how should the request express that choice?"
---

Give a settings object a field named a/b containing a nullable note. Set the note to null, delete it and restore its previous value. Save input and parsed result each time and check key presence. The form can show an empty box for very different states.

<span id="case-099-rfc-8259"></span>

## RFC 8259 · The JavaScript Object Notation (JSON) Data Interchange Format

The specification recommends unique names; parsers differ in their handling of duplicates. Feed a saved fixture with two identical member names to the libraries used by your producer and consumer and document the accepted input contract.

A fixture containing two fields both named status can produce a last value, an error, or another library-defined result. Prefer recording the result each actual library produces over assuming the first parser's policy is universal.

Once an object becomes an ordinary map, evidence of a duplicate key may be gone. Capture positions while reading members to report a line number.

[RFC 8259 §4](https://www.rfc-editor.org/rfc/rfc8259.html#section-4)

<span id="case-100-rfc-6901"></span>

## RFC 6901 · JavaScript Object Notation (JSON) Pointer

A member literally named a/b needs the escaped token a~1b, while a tilde uses ~0. Test an ordinary nested object and an object whose keys contain those characters, then compare the values the two pointers select.

In an object with a/b as one key and a as another containing a nested b, /a~1b selects the literal key and /a/b selects the nested member. Give them different values so a mistaken implementation cannot pass by coincidence.

An empty pointer string selects the document. With an object at the root, a single slash selects the member with an empty name. Give that member a number to see the difference.

[RFC 6901 §4](https://www.rfc-editor.org/rfc/rfc6901.html#section-4)

<span id="case-101-rfc-6902"></span>

## RFC 6902 · JavaScript Object Notation (JSON) Patch

Removing one element from an array changes the indexes of later elements. Take a three-item reading list, remove the first item and replace a later one; write out the intermediate document before judging which path is correct.

Start with `["A", "B", "C"]`. After removing index 0 the document is `["B", "C"]`. Replacing index 1 now affects C. Writing these two intermediate lists is often enough to resolve a confusing patch review.

Switch to a four-item list. To remove the original elements at indices 1 and 3, remove 3 first. Removing 1 shifts the original 3 to index 2.

Now try an invalid second path in a single HTTP PATCH request. The server must reject the change as a whole, leaving the first operation uncommitted. For a library call on an object in memory, check the library’s failure behaviour separately.

[RFC 6902 §4](https://www.rfc-editor.org/rfc/rfc6902.html#section-4)

<span id="case-102-rfc-7396"></span>

## RFC 7396 · JSON Merge Patch

Arrays are replaced as values. Compare omitting a nickname field, supplying it as null and replacing a list of tags with a one-item array.

If `tags` initially holds `["tea", "books"]`, a patch giving `tags` the array `["books"]` leaves exactly that array. To preserve tea, the producer needs to include it in the replacement or choose a different update contract.

For a member that must remain present with a null value, use an explicit JSON Patch add operation to avoid merge patch deletion semantics.

[RFC 7396 §2](https://www.rfc-editor.org/rfc/rfc7396.html#section-2)

<span id="case-103-rfc-8785"></span>

## RFC 8785 · JSON Canonicalization Scheme (JCS)

Start with two objects whose member order differs, canonicalise them and compare the resulting bytes before hashing. Keep string content unchanged throughout.

Canonicalising objects with keys b then a and a then b should give the same property order. Two strings with different Unicode code-point sequences remain different inputs; canonical JSON does not silently normalise their text.

Canonicalisation orders object members while preserving array order. Swapping [1,2] for [2,1] should still change the bytes.

[RFC 8785 §3.2](https://www.rfc-editor.org/rfc/rfc8785.html#section-3.2)

<span id="case-104-rfc-9457"></span>

## RFC 9457 · Problem Details for HTTP APIs

Give a validation failure a stable type and localise the human explanation. A client can branch on the type while the user reads an explanation in their language.

For an expired invitation, keep one documented problem type and return language-specific detail. If multiple people report the incident, an instance reference or a separately documented support ID can help match a report to the correct occurrence.

Translate the explanation into English. A client matching a word in detail can lose the invitation error it recognised in Chinese.

[RFC 9457 §3](https://www.rfc-editor.org/rfc/rfc9457.html#section-3)
