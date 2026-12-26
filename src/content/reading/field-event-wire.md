---
category: "technology"
weight: 105
publicDomain: false
sourceUrl: "https://www.rfc-editor.org/rfc/rfc3339.html"
sourceDate: "2026-12-22"
titleZh: "一批离线事件重新上传后，怎样还原时间和原始内容"
descriptionZh: "手机回拨时钟，第三条事件先到，第二条音频只传了一半。拿三行记录亲手排一次，看看哪里该留空。"
bylineZh: "objectnotfound"
signalZh: "RFC 3339 · RFC 9557 · RFC 9562 · RFC 4648 · RFC 8949 · RFC 7464 · RFC 9530"
sourceLabelZh: "对照文档 · RFC 3339"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "手机好不容易连上网，第三条先报到，第二条只送来一截录音。列表倒是排得整整齐齐。可手指点到第二条，谁来告诉听的人，后半句还没传完？我情愿在那一行留个显眼的缺口，免得替说话的人擅自收尾。"
questionZh: "第一批只到了 41 和 43。页面要不要先显示“结束记录”？给 42 留的位置上，现在哪几个字写得准，哪几个字还得等它到了才能写？"
titleEn: "Reconstructing time and payload after an offline upload"
descriptionEn: "A clock jumps back during offline recording. Reconstruct the order of three events and keep an incomplete audio attachment visible."
bylineEn: "objectnotfound"
signalEn: "RFC 3339 · RFC 9557 · RFC 9562 · RFC 4648 · RFC 8949 · RFC 7464 · RFC 9530"
sourceLabelEn: "Reference · RFC 3339"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "The phone finally gets a signal. Event three arrives first. Event two brings only part of a recording. I can make the list look perfectly tidy. But when someone taps that second row, how will they know the rest of the sentence is missing? I’d rather leave a visible gap than finish the sentence for the speaker."
questionEn: "Only 41 and 43 have arrived. Would you display End yet? What can you truthfully put in the gap for 42 now, and what must wait for its arrival?"
---
Sort these rows by the phone clock. Now try arrival order. Which sort reproduces the recording session?

| Local sequence | Phone clock | Arrival rank | Payload received |
| --- | --- | --- | --- |
| 41 | 08:59 | 2 | Start |
| 42 | 09:00 | 3 | First four audio bytes |
| 43 | 08:51 | 1 | End |

One phone assigns consecutive numbers in a single session. After event 42 its clock went back ten minutes. Both sorts put End first. Restore 41, 42, 43 by sequence number, keep the original times for inspection and mark the attachment on 42 as incomplete.

Stand in eight bytes for the recording. The sender has `00 FF 41 42 43 44 45 46`. The receiver has `00 FF 41 42`. After a retry, compare all eight positions. You can have three rows long before you have a complete recording.

## Ordering events and recovering the time

<span id="case-105-rfc-3339"></span>

### RFC 3339 · Date and Time on the Internet: Timestamps

Two strings using different offsets may denote the same instant, and textual sorting is reliable only under appropriate normalisation conditions. Parse two such representations and compare the instant separately from the original text retained for display.

2026-07-01T08:00:00+08:00 and 2026-07-01T00:00:00Z denote the same instant. They make a small regression fixture for code that groups publication events or removes duplicate notifications.

08:00 at +08:00 corresponds to 00:00Z that day. At 07:30 the conversion crosses into the previous date.

[RFC 3339 §5.6](https://www.rfc-editor.org/rfc/rfc3339.html#section-5.6)

<span id="case-106-rfc-9557"></span>

### RFC 9557 · Date and Time on the Internet: Timestamps with Additional Information

A local date and time together with a UTC offset identify an instant. A time zone name identifies the rules to apply on other dates. Compare scheduling tomorrow at the same local hour with adding twenty-four hours across a clock change.

Keep the local meeting time and the named time zone in the schedule. When showing a particular occurrence, compute that date's offset under the applicable rules. Last month’s offset may have expired.

Extend a weekly nine o’clock meeting across a daylight saving change. The local hour stays fixed while its UTC time can shift by one hour.

[RFC 9557 §3](https://www.rfc-editor.org/rfc/rfc9557.html#section-3)

<span id="case-107-rfc-9562"></span>

### RFC 9562 · Universally Unique IDentifiers (UUIDs)

Multiple IDs can still be generated within a millisecond. Compare sorting by identifier with the order two independent machines actually observed the events.

If two workers generate IDs during one millisecond, compare their application event sequence or a recorded parent operation before inferring causation from their UUIDs. Even good clock synchronisation cannot supply a missing causal link.

Sort ten UUIDv7 values from one millisecond, then change message delivery order between processes. The identifiers stay put while the receive log changes.

[RFC 9562 §5.7](https://www.rfc-editor.org/rfc/rfc9562.html#section-5.7)

## Resume at the next record and recover the missing bytes

<span id="case-110-rfc-7464"></span>

### RFC 7464 · JavaScript Object Notation (JSON) Text Sequences

A reader can look for the next separator after a damaged record. Compare this with a file whose records are assumed to occupy one physical line even when formatted for readability.

In a local import fixture, truncate the second of three records. A recovering reader can surface that failure and resume at the third separator; the test should also assert that record one was not emitted twice.

Show the record separator as hex 1E to distinguish a new record from a line break inside formatted JSON.

[RFC 7464 §2](https://www.rfc-editor.org/rfc/rfc7464.html#section-2)

<span id="case-109-rfc-8949"></span>

### RFC 8949 · Concise Binary Object Representation (CBOR)

Encode one piece of UTF-8 text once as text and once as bytes. A decoder can preserve that distinction even though printing both values as text may make them look identical.

A textual identifier such as AB and a two-byte binary identifier whose bytes are 41 and 42 hexadecimal can print alike. Preserve the CBOR major type when passing either value into a schema validator.

Prefix 41 42 with 42 for a two-byte string. Change the prefix to 62 for a text string. All these numbers are hexadecimal.

[RFC 8949 §3.1](https://www.rfc-editor.org/rfc/rfc8949.html#section-3.1)

<span id="case-108-rfc-4648"></span>

### RFC 4648 · The Base16, Base32, and Base64 Data Encodings

The URL-safe variant changes two alphabet characters; padding requirements depend on the referring protocol. Use a short binary fixture that actually exercises those characters and check what your producer and consumer expect at the boundary.

The single byte 0xFF encodes as /w== in standard Base64 and _w== with the URL-safe alphabet and padding. This tiny input exercises an alphabet difference that a test containing only the word hello might miss.

Three bytes of 0xFF give four slashes in standard Base64 and four underscores in its URL-safe variant. Padding plays no part here.

[RFC 4648 §5](https://www.rfc-editor.org/rfc/rfc4648.html#section-5)

<span id="case-117-rfc-9530"></span>

### RFC 9530 · Digest Fields

Content-Digest covers the message content. Repr-Digest covers the selected representation. A partial download can give the two fields different byte ranges.

A download of bytes 0 through 99 of a larger file supplies a handy test pair. Compute the digest of those hundred bytes and the digest of the entire selected representation, documenting the content coding in effect before comparing either value.

Request two disjoint ranges of one unchanged representation. The Repr-Digest can stay the same while Content-Digest differs.

[RFC 9530 §3](https://www.rfc-editor.org/rfc/rfc9530.html#section-3)

When the same events travel over a chat connection, separate reads from messages. [Why a chat message can arrive in pieces](/reading/field-live-message/)
