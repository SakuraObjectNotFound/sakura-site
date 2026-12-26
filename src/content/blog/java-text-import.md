---
title: "Preserving accents and empty fields during contact imports"
description: "Use trailing fields, combining marks and locale changes to explain row counts and name collisions."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
summaryZh: "用末尾空字段、组合字符和区域设置排查导入后的行数与重名。"
---

Use two unquoted rows. End the first with a comma and put a space in the last field of the second. Give one name a precomposed é and the other an e with a combining accent. Import twice and count raw rows, valid contacts and possible duplicates separately. Use a CSV parser for quoted commas and multiline fields.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-workshop-lines`, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-workshop-lines"></span>

## Does the last Return add a note?

An editor sees three rows in a text box but the preview renders two. I marked empty positions with brackets and counted logical lines alongside the slots left by splitting on separators.

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a\n","a\n\n",""}) {
            System.out.println(s.lines().count());
        }

        for (String s : new String[]{"x\r\n", "x\r\n\r\n", "", "\n"}) {
            String marked = s.lines().map(x -> "[" + x + "]")
                .collect(java.util.stream.Collectors.joining());
            System.out.println(s.lines().count() + "/" + s.split("\\R", -1).length
                + " <" + marked + ">");
        }
    }
}
```

```text
1
2
0
1/2 <[x]>
2/3 <[x][]>
0/1 <>
1/2 <[]>
```

The second CRLF terminates an empty line. The cursor position ready for the next keystroke contributes no further logical line. Empty input makes the distinction stark. The line stream has zero elements while splitting with trailing empties retains a slot.

I use logical lines for the preview and preserve original separators for export. Add separate fixtures for Unicode line separators if the product accepts them. The regular expression recognizes more line breaks than the line stream.

Complete example · `java-workshop-lines/Demo.java`

<span id="case-java-workshop-csv-tail"></span>

## Should the importer invent a missing field?

My import format carries an ID, a nickname and a note. An explicit empty note clears its old value. A legacy two-column row leaves it alone. Padding short rows on arrival would erase notes during migration.

```java
for (String row : new String[]{"7,A", "7,A,", "7,,ok", "7,\"A,B\",ok"}) {
    String[] c = row.split(",", -1);
    String op = switch (c.length) {
        case 2 -> "keep";
        case 3 -> c[2].isEmpty() ? "clear" : "replace";
        default -> "review";
    };
    System.out.println(c.length + " " + op);
}
```

**Lines 4–7 of the full output**

```text
2 keep
3 clear
3 replace
4 review
```

A single comma changes the operation in the first two rows. An empty nickname must occupy its slot in the third or the note slides into it. The quoted comma in the last row exposes the limits of a literal split.

I use this splitter only when the format forbids embedded commas. For quoted or multiline data I let a CSV parser configured for that dialect assemble a complete record before deciding whether to keep, clear or replace the note.

Complete example · `java-workshop-csv-tail/Demo.java`

<span id="case-java-workshop-blank"></span>

## A cursor moves across an empty name

Paste a nonbreaking space into a required name field and the warning can disappear. I print the first code point in hex before deciding which spacing characters count as a name in this particular form.

```java
for (String s : new String[]{"\u00a0", "\u2003", "\u200b", "A\u00a0B"}) {
    boolean empty = s.codePoints().allMatch(c ->
        Character.isWhitespace(c) || Character.isSpaceChar(c));
    System.out.printf("U+%04X %b %b%n", s.codePointAt(0), s.isBlank(), empty);
}
```

**Lines 4–7 of the full output**

```text
U+00A0 false true
U+2003 true true
U+200B false false
U+0041 false false
```

The second column follows Java whitespace rules. The third also accepts Unicode space characters, which flips the first row. A zero-width space satisfies neither predicate. Some invisible characters fall outside the space categories. The A in the last example makes the whole field nonempty.

I test a field containing only separators separately from a name with an internal separator. If a lone zero-width space must be rejected, give it an explicit rule. Removing all formatting characters would change legitimate input.

Complete example · `java-workshop-blank/Demo.java`

<span id="case-java-workshop-codepoints"></span>

## How many times should Backspace fire?

I put a cup, an accented letter and a hand with a skin tone into a search box. A one-code-point avatar would lose part of the last two. These inputs let me measure three different lengths at once.

```java
var cluster = java.util.regex.Pattern.compile("\\X");
for (String s : new String[]{"🍵", "e\u0301", "👍🏽", "ab"}) {
    int points = s.codePointCount(0, s.length());
    long groups = cluster.matcher(s).results().count();
    System.out.println(s.length() + " " + points + " " + groups);
}
```

**Lines 4–7 of the full output**

```text
2 1 1
2 2 1
4 2 1
2 2 2
```

The columns count UTF-16 units, code points and extended grapheme clusters. The accent attaches to a letter and the skin tone modifies a gesture. Both examples have two code points but each matches one cluster. Two ordinary letters provide the control.

For the avatar I cut at the end of the first match and check encoded bytes separately at upload. A grapheme boundary is a useful editing convention. Pixel width still depends on layout in the chosen font.

Complete example · `java-workshop-codepoints/Demo.java` In that folder run `java "-Dfile.encoding=UTF-8" Demo.java`.If the first line says 2 where you expected 1, check that the file was saved as UTF-8.

<span id="case-java-workshop-nfc"></span>

## The search hit loses its accent

I built an accented e from two code points and added an exclamation mark. The index stores NFC while the viewer highlights the original. A correct match and a correct highlight require separate checks.

```java
String raw = "e\u0301!";
String key = Normalizer.normalize(raw, Normalizer.Form.NFC);
System.out.println(raw.indexOf('!') + " " + key.indexOf('!'));
System.out.println((int) raw.charAt(key.indexOf('!')));
System.out.println(key.startsWith("e") + " " + key.startsWith("é"));
```

**Lines 4–6 of the full output**

```text
2 1
769
false true
```

Offset one locates the exclamation mark in the index. Reuse it on the original and the value is 769, the combining accent U+0301. The third line shows that the composed form retains the accent. Accent-insensitive search requires a separate policy.

For short titles I can search and render the same normalized string. For verbatim editions I store source spans with the indexed segments and test hits on both sides of a combining mark.

Complete example · `java-workshop-nfc/Demo.java` In that folder run `java "-Dfile.encoding=UTF-8" Demo.java`.

<span id="case-java-workshop-locale-key"></span>

## Building the same index on two machines

An indexer writes a product key and a query service recreates it. I supply two locales in one process to isolate the effect of case conversion. Keep the host fixed and the database offline.

```java
var tr = Locale.forLanguageTag("tr");
String input = "INVOICE";
String fixed = input.toLowerCase(Locale.ROOT);
String local = input.toLowerCase(tr);
System.out.println(fixed.equals(local));
System.out.printf("U+%04X U+%04X%n", fixed.codePointAt(0), local.codePointAt(0));
System.out.println(local.toLowerCase(Locale.ROOT).equals(fixed));
```

**Lines 4–6 of the full output**

```text
false
U+0069 U+0131
false
```

In Turkish, capital I here maps to a dotless lowercase letter. The third line matters most. Running a previously lowercased key through the root locale leaves that distinction in place. Updating only the query service strands old entries.

I rebuild protocol keys from original identifiers and list collisions before switching. Names shown to readers still follow the conventions of their language. Index rules have a different audience.

Complete example · `java-workshop-locale-key/Demo.java`

## Sources

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Java SE 17 · Normalizer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/text/Normalizer.html)
- [Java SE 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)

## Reflection

Finding both spellings of é is a kindness. Merging the two business cards for me is a kindness too far. When I write back tomorrow I still want to copy the name exactly as the person gave it to me.

## A question to consider

Two records share a name, an employer and even a phone number. It turns out both cards list the company switchboard. What else on the original cards might help? Without that evidence, should the contacts app go ahead and merge them?
