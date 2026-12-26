---
title: "Four Chinese characters, six tokens or two?"
description: "Run two tokenizers on the same Chinese shop signs. Inspect the bytes of a split character and see what happens to a final newline."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Tokenization", "Python"]
featured: false
draft: false
summaryZh: "实际拆开「暂停营业」「请稍候」和一个换行，看清汉字、字节、编号各在数什么。附可复算的 Python 短程序。"
---

A shopping centre is fitting a status strip beside each shop name. A little rectangle has room for 暂停营业, “temporarily closed.” At a busy collection counter it can say 请稍候, “please wait.” The designer has tested the font, size and margins. Four Chinese characters fit.

Now someone wants a language model to turn the status messages into an announcement for shoppers. A new column appears on the spreadsheet, headed “tokens.” It's awfully tempting to copy the character counts into it. Two tidy columns, job done.

Let's check two rows. We put four on the first and counted six. On another count we got two. We put three on the second and counted four. Who made the mistake?

## A ruler with a name on it

Here are measurements with version 0.14.0 of the Python package tiktoken. The last two headings name the encodings. Each test used exactly the Chinese characters you see, with no surrounding quotes, spaces or newlines.

| Counter sign | Characters | cl100k_base | o200k_base |
| --- | --- | --- | --- |
| 暂停营业 | 4 | 6 | 2 |
| 请稍候 | 3 | 4 | 3 |
| 请稍后 | 3 | 3 | 3 |
| 售罄 | 2 | 4 | 3 |
| 天气 | 2 | 3 | 1 |

I slipped in 天气, “weather,” on purpose. It takes up two character spaces, just like 售罄, “sold out.” In the last column one costs three times as many tokens as the other. Before using an average from these five rows to estimate a whole shopping centre's new product names, take a look at the place names, model numbers and punctuation in the real list.

A language model takes a sequence of numbers. A tokenizer divides the text into pieces according to a set of rules and supplies an ID for each piece. Each piece is a token. The Chinese term for tokenization suggests dividing a sentence into words, much as you might in a language lesson. Suspend that picture for a moment. Give 暂停营业 to the encoding on the right and the IDs are 110581 and 143251, corresponding neatly to 暂停 and 营业. A language teacher might accept that one.

## Taking 候 apart

Switch to the encoding on the left. Type 请稍候 and we collect four tickets in order, 15225, 94366, 20022 and 247. The first two cover a whole character apiece. What about the others? Fetch the bytes that go with each ticket and write them in hexadecimal.

```text
15225    e8 af b7     请
94366    e7 a8 8d     稍
20022    e5 80
  247    99
```

In UTF-8 we need all three bytes e5 80 99 for 候. The tokenizer put a boundary inside the character. If we insist on displaying the bytes on each ticket as text the moment it arrives, we may see replacement characters on the screen. Imagine filing a bug report about a missing 候 in the font. Where would the font designer even start looking?

The method used here is byte pair encoding, often shortened to BPE. Think of starting with individual bytes. During training, within allowed pieces of text, find a frequent adjacent pair, merge it into a new unit and look again. When encoding fresh text, follow the learned merge priorities and the rules for splitting the input. Different encodings have different merge tables. One ticket can cover two characters. One character can take two tickets. A high ID just identifies an entry in this particular table.

To see how many bytes an ID carries, count the hex digits in the program's output. Every two digits give you one byte. Ticket 247 has one byte and ticket 94366 has three. There is a trap in the order too. Reassemble the bytes in arrival order. Sort the IDs numerically and even the first character will go wrong.

## Room for a full stop

Try this in a Python environment with the package installed. A backslash followed by n inside the string stands for a newline. Printing with repr exposes the newline at the end.

```python
import tiktoken

for name in ("cl100k_base", "o200k_base"):
    enc = tiktoken.get_encoding(name)
    for text in ("暂停营业", "请稍候", "请稍后", "售罄", "天气",
                 "请稍后。", "请稍后。\n"):
        ids = enc.encode(text)
        parts = [enc.decode_single_token_bytes(i).hex() for i in ids]
        print(name, repr(text), len(ids), ids, parts)
        assert enc.decode(ids) == text
```

The last two strings both take four tokens in both encodings. In the left column the full stop gets ticket 1811 on its own. Add the newline and the last ticket becomes 9174, covering both the full stop and the newline. Same count, different ending. Count the body and separator independently and even the arithmetic can come out wrong.

Suppose tomorrow's announcement will cover ten counters. Assemble names, statuses and separators in their actual order before measuring with the tokenizer for the intended model. We have only measured plain text here. Chat roles, instructions and generated text have their own costs. Check the service's usage record for a real request. Keep the original character column for the shopping centre display. The final test of what fits still belongs on that screen.

## Sources

- [OpenAI’s tiktoken implementation and introduction](https://github.com/openai/tiktoken)
- [Encoding, counting and inspecting bytes in the OpenAI Cookbook](https://developers.openai.com/cookbook/examples/how_to_count_tokens_with_tiktoken)

## Reflections

The most tempting edit is to 请稍候. Substitute the homophone 后 for 候 and one column gets shorter. But 请稍后 sounds like the beginning of an instruction. Come back later? Collect later? The announcer will have to supply the words we saved.

## A question to consider

A counter sends a message to the display in three instalments, with a one-second pause just after ID 20022. You want customers to see the complete characters as soon as possible. Which bytes would you hold back? How could you use both encodings and several different pause points to verify that the finished message always reads the same?
