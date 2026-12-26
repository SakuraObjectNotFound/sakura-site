---
title: "When a tool returns half a table"
description: "Match asynchronous results and track terminal state, pagination and truncation before reporting totals."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Tool Calling"]
draft: false
summaryZh: "给异步结果配对，区分终态、分页和截断，避免把小计写成总计。"
---

The warehouse reports 23 rows at ten per page. This interface lets us request two page numbers in parallel. Page two arrives first, then page one. We’ve used up our calls. Here’s what we can tell purchasing.

> We received 20 rows from pages 1 and 2. One page remains unread and we’ve reached our call limit. We can give you a subtotal for these two pages.

Keep the call IDs, page numbers and reason for stopping. Some interfaces return a marker called a cursor that you need for the next request. Save that too. With such an interface the next call has to wait for the cursor.

On a second pass give the last row of page one and the first row of page two the same record ID. Now we have 20 rows but only 19 distinct IDs. Even the subtotal needs a check for double counting. Only if the total and both pages came from the same frozen list can we say that 23 − 19 = 4 records are missing.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-tool-budget`, run `java ToolBudget.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-tool-budget"></span>

## Does a timeout spend a tool slot?

One answer allows two external attempts. The model supplies malformed input, fixes it, hits a timeout, retries successfully and asks for details. The point at which a slot is reserved determines the outcome.

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ToolBudget {
  static boolean reserve(AtomicInteger remaining) {
    return remaining.getAndUpdate(n -> n > 0 ? n - 1 : 0) > 0;
  }

  public static void main(String[] args) {
    var actual1 = reserve(new AtomicInteger(1));
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = reserve(new AtomicInteger(0));
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var left = new AtomicInteger(2);
    for (String step : List.of("invalid","timeout","retry","details")) {
        if (step.equals("invalid")) {
            System.out.println("local " + left.get());
            continue;
        }
        boolean allowed = reserve(left);
        System.out.println(step + " " + allowed + " " + left.get());
    }
  }
}
```

```text
true
false
local 2
timeout true 1
retry true 0
details false 0
```

The opening `true` and `false` use separate counters with one and zero attempts left. The four steps of a single run begin at `local 2`.

A malformed request stops locally with both attempts intact. The first call times out, but the warehouse may still be working on it. That attempt counts. The successful retry spends the last one, leaving none for details. Refunding every timeout would let a persistently slow service defeat this counter.

This budget counts outbound attempts. Limit local correction steps and total elapsed time separately. Concurrent calls should share one request budget while recording their own outcomes.

Complete example · `java-tool-budget/ToolBudget.java`

<span id="case-java-tool-correlate"></span>

## Two replies claim the same call ID

Request price and stock concurrently. Stock arrives first. Price is followed by an identical repeat and then a conflicting value. A simple map would keep the final write. Detect the conflict before overwriting anything.

```java
var ids = List.of("price","stock","eta");
var replies = new HashMap<String,String>();
var conflicts = new TreeSet<String>();
for (String[] e : new String[][]{{"stock","3"},{"price","10"},{"price","10"},{"price","12"}}) {
    String prior = replies.putIfAbsent(e[0], e[1]);
    if (prior != null && !prior.equals(e[1])) conflicts.add(e[0]);
}
for (String id : conflicts) replies.put(id, "CONFLICT");
System.out.println(ordered(ids, replies));
```

**Line 3 of the full output**

```text
[CONFLICT, 3, PENDING]
```

The identical price repeat changes nothing. Ten and twelve together produce a conflict marker in the price slot. Stock remains second and the missing arrival estimate keeps its place. Readers can distinguish a pending result from one needing investigation.

Give each invocation its own ID and accept replies only for the current turn. Store status separately from the business value so that an item literally named `PENDING` remains unambiguous.

Complete example · `java-tool-correlate/ToolCorrelate.java`

<span id="case-java-tool-outcomes"></span>

## An empty lookup and a timeout need different answers

A reader asks about deliveries today. The list endpoint returns an empty array, another request times out and an item lookup references a missing ID. Combine the response code and row count before drafting a reply.

```java
record Response(int http, int rows) {}
for (var response : List.of(new Response(200,0), new Response(200,2),
                            new Response(404,0), new Response(504,0))) {
    String state = outcome(response.http());
    if (response.http() == 200 && response.rows() == 0) state = "empty-list";
    System.out.println(state);
}
```

**Lines 3–6 of the full output**

```text
empty-list
found
missing
unavailable
```

The first row supports an empty result within the requested scope. Under this detail endpoint's contract the third indicates a missing ID. The fourth gives no basis for claiming there are no deliveries. A row count of zero takes its meaning from the outcome.

Validate the payload against each endpoint's contract before producing a public state and next step. A missing required list is a parsing failure. Retry only repeatable requests within budget.

Complete example · `java-tool-outcomes/ToolOutcomes.java`

<span id="case-java-tool-pagination"></span>

## A row disappears between pages

A list is ordered by ID with two rows per page. After reading A and B, row A disappears. The next request still starts at offset two. Compare that page with a continuation after the last seen ID.

```java
var original = List.of("A","B","C","D","E");
int offset = nextOffset(0, 2, original.size());
var changed = List.of("B","C","D","E");
String last = original.get(offset - 1);
System.out.println(changed.stream().skip(offset).limit(2).toList());
System.out.println(changed.stream().filter(id -> id.compareTo(last) > 0).limit(2).toList());
System.out.println(nextOffset(offset, 2, changed.size()));
```

**Lines 3–5 of the full output**

```text
[D, E]
[C, D]
-1
```

Removing A moves C from third to second. Skipping two now skips B and C, and the offset calculation even signals completion. Continuing after B still finds C. This depends on a unique, consistently ordered ID.

Offsets work for a frozen export. Bind a live continuation to the original filters and ordering. Restart at page one when the reader changes a filter.

Complete example · `java-tool-pagination/ToolPagination.java`

<span id="case-java-tool-projection"></span>

## Three new fields arrive upstream

A delivery tool originally returned status and arrival time. Its new version adds a warehouse note, a display color and an internal ID. Include an order without an estimate and test both additions and omissions.

```java
var base = Map.of("status","sent","eta","Friday");
var extended = new HashMap<>(base);
extended.putAll(Map.of("note","shelf 2","color","blue","internalId","k9"));
System.out.println(project(extended).equals(project(base)));
System.out.println(project(extended));
System.out.println(project(Map.of("status","waiting")));
System.out.println(project(Map.of("eta","")));
```

**Lines 3–6 of the full output**

```text
true
{status=sent, eta=Friday}
{status=waiting}
{eta=}
```

`project` picks the columns the model may see, an operation called projection. The first two lines show that adding three columns still leaves just status and estimated arrival. The third omits `eta` altogether. The fourth includes it with an empty value. Neither promises delivery today.

Define display behavior for missing, blank and valid dates. Keep visual styling in the client. Validate allowed status values too, since a familiar key can still arrive with a paragraph of unexpected text.

Complete example · `java-tool-projection/ToolProjection.java`

<span id="case-java-tool-truncate"></span>

## A complete code point can still lose an accent

A preview can begin with an emoji or an accented letter. Encode the same visible é as one code point and as a letter plus a combining mark. Limit the preview to one code point and compare the result.

```java
for (String s : List.of("😀!", "\u00e9!", "e\u0301!")) {
    String cut = preview(s, 1);
    System.out.printf(Locale.ROOT, "%s %d %d U+%04X%n",
        cut, cut.length(), cut.codePointCount(0, cut.length()), cut.codePointAt(0));
}
```

**Lines 3–5 of the full output**

```text
😀 2 1 U+1F600
é 1 1 U+00E9
e 1 1 U+0065
```

The emoji occupies two UTF-16 code units and survives a one-code-point limit. The precomposed é survives too. In the last case the accent lives in the next code point, leaving plain e. The letter and combining accent normally belong to one grapheme cluster.

For display previews use grapheme boundaries and test combining marks and multi-code-point emoji. For model budgets measure the final formatted text with the target tokenizer, including any ellipsis.

Complete example · `java-tool-truncate/ToolTruncate.java` In that folder run `java "-Dfile.encoding=UTF-8" ToolTruncate.java`.Count the blank second line too. If the assertion fails, check whether the flower in the source file is still intact.

## Sources

- [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [Java 17 · JLS 14.11](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.11)
- [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Unicode · Text Segmentation](https://www.unicode.org/reports/tr29/)
- [Java 17 · Math](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html)

## Reflection

There’s a familiar face at the warehouse. Saw me off at the bottom of page one, met me again at the top of page two. Hard to tell purchasing I’ve found ten more items after a welcome like that.

## A question to consider

Twenty rows across two pages have just nineteen distinct IDs. One extra call buys page three. It has three fresh IDs and says there’s no next page. The first page reported 23 records and the warehouse made changes during the search. Purchasing asks, “Do we have all 23 now?” Show them your page count, row count and distinct ID count.
