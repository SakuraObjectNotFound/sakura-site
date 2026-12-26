---
title: "Catching a plausible but wrong invoice in Java"
description: "Check fields, line items, supporting text and repair attempts before accepting an invoice."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Structured Output"]
draft: false
summaryZh: "按字段、行项目、原文证据和修复次数逐层检查，给无法确认的单据留下出口。"
---
Put invoice A17 beside the extracted result. Cover the total and try writing one note for the receiving clerk and another for accounts.

| Source | Quantity | Detail |
| --- | --- | --- |
| Row 1, same item | 2 cartons | 12 pieces per carton |
| Row 2, same item | 2 pieces | Free of charge |

The clerk can count 2 × 12 + 2 = 26 pieces. Accounts still needs evidence. The model reports a quantity of 4, a unit price of 30 and a total of 120. It has counted cartons and pieces together and included the gifts in the calculation. The multiplication works, but nothing in the rows above tells us whether 30 is per carton, per piece or a guess.

Keep both rows of A17 with their source positions, units and gift flags. Check the delivery count and leave the amount pending until you find the pricing basis on the original. Now switch to an invoice with known line amounts and see what adding them up can actually rule out.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Save the class below as `LineTotal.java` and run `java LineTotal.java`. For the later citation check, unpack the archive, open `java-citation-ids`, run `java CitationIds.java` and compare the result with `expected.txt`. The two archive directories for this article are `java-citation-ids` and `java-bounded-repair`. The first seven listings are self-contained. Save each in a separate `.java` file named after its class.

<span id="case-java-line-total"></span>

## Cross-check extracted invoice totals

The two line amounts passed to `LineTotal` are already in cents. Add 125 and 275, then compare the sum with printed totals of 400 and 399 in turn. The code also rejects empty lists and negative amounts. It receives neither unit prices nor quantities. Even a `true` result leaves the unit mix-up on A17 unchecked.

```java
import java.util.*;

public class LineTotal {
  static boolean balances(List<Integer> lines, long total) {
    return !lines.isEmpty()
        && lines.stream().allMatch(n -> n >= 0)
        && lines.stream().mapToLong(Integer::longValue).sum() == total;
  }

  public static void main(String[] args) {
    var actual1 = balances(List.of(125, 275), 400);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = balances(List.of(125, 275), 399);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

The lines add up to 400 cents. The second bill is a cent off, but `false` can’t tell us which figure was copied incorrectly. Try 124 and 276 with a printed total of 400. The two mistakes cancel out and the check passes. To trace them we’ll need the original line for each number.

<span id="case-java-extraction-duplicates"></span>

## Detect duplicate invoice lines by source position

Page two has a second line of its own. Reading that line once is different from reading page one’s second line twice. Keep the page number in the identifier so a reviewer can trace a duplicate to its source.

```java
import java.util.*;

public class ExtractionDuplicates {
  static boolean unique(List<String> positions) {
    return new HashSet<>(positions).size() == positions.size();
  }

  public static void main(String[] args) {
    var actual1 = unique(List.of("p1:2", "p2:2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = unique(List.of("p1:2", "p1:2"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

Line two on two different pages has two origins. Repeating p1:2 shrinks the set relative to the input list.

<span id="case-java-required-fields"></span>

## Find missing fields in an extracted record

An extraction completes and the expected key is present, but its value is a few spaces. Put that record beside a populated one when testing the point where extracted data becomes eligible for storage.

```java
import java.util.*;

public class RequiredFields {
  static List<String> missing(Map<String, String> row) {
    return List.of("vendor", "amount").stream()
        .filter(k -> row.getOrDefault(k, "").isBlank())
        .toList();
  }

  public static void main(String[] args) {
    var actual1 = missing(Map.of("vendor", "Ada", "amount", "8"));
    if (!Objects.equals(actual1, List.of())) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = missing(Map.of("vendor", " "));
    if (!Objects.equals(actual2, List.of("vendor", "amount")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
[]
[vendor, amount]
```

The first `[]` means nothing is missing. In the second record the vendor is a space and the amount key is absent. `getOrDefault` supplies an empty string for the missing amount and `isBlank` catches both fields. Now change `"8"` to `"eight yuan"` in the first record. The missing list stays empty. Whether the next program can read that amount is still an open question.

<span id="case-java-unknown-boolean"></span>

## Preserve an unknown answer in boolean extraction

A customer explicitly declines renewal. Another email says nothing about renewal at all. A third state in the extraction result lets support distinguish an instruction to stop from a reason to ask a follow-up question.

```java
import java.util.*;

public class UnknownBoolean {
  static String consent(String s) {
    return switch (s.strip().toLowerCase(Locale.ROOT)) {
      case "yes" -> "granted";
      case "no" -> "declined";
      default -> "unknown";
    };
  }

  public static void main(String[] args) {
    var actual1 = consent("no");
    if (!Objects.equals(actual1, "declined")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = consent("");
    if (!Objects.equals(actual2, "unknown")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
declined
unknown
```

An explicit `no` records a refusal. An empty string falls through to `default`, as does wording the program doesn’t recognise. On A17 we’d likewise distinguish an empty gift field from an explicit “not a gift”.

<span id="case-java-quantity-units"></span>

## Normalise units in extracted dimensions

The warehouse wants one unit of length. Product pages may use centimetres or millimetres. Read the unit beside the number before choosing a multiplier, and keep the raw measurement available for review.

```java
import java.util.*;

public class QuantityUnits {
  static String mm(int n, String unit) {
    if (n < 0) return "review";
    return switch (unit) {
      case "mm" -> String.valueOf(n);
      case "cm" -> String.valueOf(10L * n);
      default -> "review";
    };
  }

  public static void main(String[] args) {
    var actual1 = mm(12, "cm");
    if (!Objects.equals(actual1, "120")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = mm(12, "inch");
    if (!Objects.equals(actual2, "review")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
120
review
```

`12 cm` becomes 120 millimetres. There’s no branch for `inch`, so that goes to review. A17’s boxes pose an extra problem. Centimetres always convert to millimetres by the same factor. The 12 items per box came from this invoice and may change with the product.

<span id="case-java-iso-dates"></span>

## Validate dates extracted from appointment emails

A date extracted from a booking email is about to enter a calendar. A convincing year-month-day shape is only the first check. Run one real date and one date beyond the end of its month through the same parser.

```java
import java.time.*;
import java.util.*;

public class IsoDates {
  static boolean date(String s) {
    try {
      LocalDate.parse(s);
      return true;
    } catch (DateTimeException e) {
      return false;
    }
  }

  public static void main(String[] args) {
    var actual1 = date("2024-02-29");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = date("2026-02-29");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

February 29 fits the 2024 calendar but has no place in 2026. If the original said 2024 and the model copied a different leap year, this check would still pass.

<span id="case-java-evidence-span"></span>

## Check that an extracted quote occurs in the source

One extra word, “free”, changes what a returns policy promises. Before considering the interpretation, locate the entire quoted passage in the supplied source, including that added word.

```java
import java.util.*;

public class EvidenceSpan {
  static boolean quoted(String doc, String quote) {
    return !quote.isBlank() && doc.contains(quote);
  }

  public static void main(String[] args) {
    var actual1 = quoted("Returns within 30 days", "30 days");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = quoted("Returns within 30 days", "free returns");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

```text
true
false
```

`Returns within 30 days` contains `30 days` but lacks `free returns`. Now try a hypothetical source, `No free returns`. The program accepts the last two words as an exact match, yet quoting them alone would reverse the promise.

<span id="case-java-citation-ids"></span>

## The citation survived a paragraph move

After an edit, paragraph two of the returns policy describes shipping addresses. It used to give the return period. An old answer still links to `p2`. Can a range check catch the move?

```java
import java.util.*;

public class CitationIds {
  static boolean cited(Set<String> context, List<String> refs) {
    return !refs.isEmpty() && context.containsAll(refs);
  }

  public static void main(String[] args) {
    var actual1 = cited(Set.of("p1", "p2"), List.of("p2"));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = cited(Set.of("p1"), List.of("p9"));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var oldIds = Set.of("returns@1/p2");
    var newIds = Set.of("returns@2/p2");
    var refs = List.of("returns@1/p2", "returns@1/p2");
    System.out.println(cited(Set.of("p2"), List.of("p2")));
    System.out.println(cited(oldIds, refs));
    System.out.println(cited(newIds, refs));
    System.out.println(new HashSet<>(refs).size());
  }
}
```

```text
true
false
true
true
false
1
```

A bare paragraph number still matches. A reference carrying document and revision resolves against the old snapshot and fails against the new one. Two mentions also yield just one distinct passage. A valid identifier alone cannot establish the number of days claimed.

Save the visible revision and location at answer time. On replay resolve that revision and compare the claim with the original sentence. Mark withdrawn evidence as unavailable. A silent redirect would send the reader to a different paragraph.

Complete example · `java-citation-ids/CitationIds.java`

<span id="case-java-bounded-repair"></span>

## When two errors trade places

A validator reports a missing date and a missing currency. On the next run it reports them in reverse order. Compare a raw error string with a stable fingerprint before spending the last retry.

```java
String before = "date,currency", after = "currency,date";
String[] codes = before.split(",");
java.util.Arrays.sort(codes);
System.out.println(next(0, before, after));
System.out.println(next(0, String.join(",", codes), after));
System.out.println(next(1, after, "date"));
System.out.println(next(1, "date", ""));
```

**Lines 3–6 of the full output**

```text
repair
review
review
accept
```

The second call compares both lists in alphabetical order and detects the stall. The third has one fewer error but has spent the retry. The last passes validation. A retry limit governs another attempt, so a valid result still gets accepted.

Build fingerprints from field paths and error codes and sort both sides. If only the user knows the missing date, ask for it. More retries cannot supply that fact.

Complete example · `java-bounded-repair/BoundedRepair.java`

## Sources

- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Spring AI · Self-Correcting Structured Output](https://spring.io/blog/2026/06/23/spring-ai-self-correcting-structured-output/)
- [Java 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)
- [Java 17 · LocalDate](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/LocalDate.html)
- [Spring AI 2.0.0 GA](https://spring.io/blog/2026/06/12/spring-ai-2-0-0-GA-available-now/)
- [Java 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Java 17 · HashSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashSet.html)
- [Java 17 · Set](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html)

## Reflection

Put me on receiving duty. I open two cartons, count to twenty-four, add the two loose pieces and sign for twenty-six. Accounts is waiting to copy the number. I’d better put the cap back on that pen. Their column says cartons.

## A question to consider

A clearer scan shows 30 yuan per carton and two free gifts. Receiving has signed for 26. What quantity goes on the payment form? Add the units to both forms and read them back to the delivery driver. How much should be on the bill?
