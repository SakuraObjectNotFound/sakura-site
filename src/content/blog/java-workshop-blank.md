---
title: "Testing blank form values with nonbreaking spaces"
description: "Pasted whitespace can change a required-field check. Try three strings that look nearly identical."
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
summaryZh: "粘贴的空格会改变必填字段的结果，先用三个肉眼相似的字符串测一次。"
---

Paste a non-breaking space from a web page and the field looks empty. String.isBlank() returns false. The form needs an explicit policy for that space.

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{" ","\u2003","\u00a0"}) {
            System.out.println(s.isBlank());
        }
    }
}
```

**Output**

```text
true
true
false
```

## A cursor moves across an empty name

Paste a nonbreaking space into a required name field and the warning can disappear. I print the first code point in hex before deciding which spacing characters count as a name in this particular form.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
for (String s : new String[]{"\u00a0", "\u2003", "\u200b", "A\u00a0B"}) {
    boolean empty = s.codePoints().allMatch(c ->
        Character.isWhitespace(c) || Character.isSpaceChar(c));
    System.out.printf("U+%04X %b %b%n", s.codePointAt(0), s.isBlank(), empty);
}
```

**Additional output**

```text
U+00A0 false true
U+2003 true true
U+200B false false
U+0041 false false
```

The second column follows Java whitespace rules. The third also accepts Unicode space characters, which flips the first row. A zero-width space satisfies neither predicate. A character can be invisible without belonging to a space category. The A in the last example makes the whole field nonempty.

I test a field containing only separators separately from a name with an internal separator. If a lone zero-width space must be rejected, give it an explicit rule. Removing all formatting characters would change legitimate input.

## Sources and further reading

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Normalising accents before indexing a search term](/blog/java-workshop-nfc/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Telling a literal plus from a form-encoded space](/blog/java-workshop-url-form/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Share these fixtures with the frontend if the product treats nonbreaking spaces as blank.

## A question to consider

Could a run of non-breaking spaces pasted from a web page pass a required-field check? Which characters should your rule cover?
