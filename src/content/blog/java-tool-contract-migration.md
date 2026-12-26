---
title: "Can an old assistant use the new tool contract?"
description: "Trace discovery, defaults and cache keys all the way to the preview a user approved."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "AI", "Tool Calling", "AI News", "langchain4j"]
draft: false
summaryZh: "从工具清单、缺省参数和缓存键一直查到用户确认的预览。"
---
The old assistant answered “How many are left?” with a total across the East and West warehouses. After an upgrade adds an optional warehouse argument, that familiar question sometimes returns eight. West still has three in stock.

Use a test account allowed to see both locations and hold stock steady at eight in East and three in West. Here is the compatibility agreement for this exercise. Check the contract of your own service before adapting it.

| Arguments sent | Expected result in this test |
| --- | --- |
| `{}` | Keep the old scope, 11 units total |
| `{"warehouse":"east"}` | East only, 8 units |
| `{"warehouse":""}` | Report the empty warehouse name and skip the stock lookup |

Clear the cache and run the rows in order. Clear it again and reverse the order. If the empty object returns eight only after an East lookup, compare the resolved scopes and cache keys for those two calls. If the very first empty object returns eight, check whether the new client supplied a default on the old caller’s behalf.

The pagination exercise later revisits omitted and explicit arguments. When changing teams or replaying old queued work, check the access scope of the individual call too.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-tool-catalog`, run `java ToolCatalog.java` and compare the result with `expected.txt`. The archive contains the five listings with source paths. Exercise annotation discovery, argument defaults and MCP client selection through your actual integration.

<span id="case-java-tool-catalog"></span>

## Consent changes after the tool list is sent

The user confirms a reservation and the model receives two tools. Before the queued request runs, the user cancels. Keep the old catalog and compare it with live state for both stock lookup and reservation.

```java
import java.util.*;

public class ToolCatalog {
  static List<String> tools(boolean confirmed) {
    return confirmed ? List.of("stock", "reserve") : List.of("stock");
  }

  public static void main(String[] args) {
    var actual1 = tools(false);
    if (!Objects.equals(actual1, List.of("stock"))) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = tools(true);
    if (!Objects.equals(actual2, List.of("stock", "reserve")))
      throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);

    var offered = tools(true);
    var current = tools(false);
    for (String request : List.of("stock","reserve","ship")) {
        boolean listed = offered.contains(request);
        boolean eligible = listed && current.contains(request);
        System.out.println(request + " " + listed + " " + eligible);
    }
  }
}
```

```text
[stock]
[stock, reserve]
stock true true
reserve true false
ship false false
```

The first two bracketed lists are separate examples of the unconfirmed and confirmed states. The withdrawal happens in the next three lines. After each tool name the first column asks whether the model was offered it and the second whether it can still run. Look for `reserve true false`. Stock lookup stays available throughout and shipping was never offered.

Recheck ticket revision, confirmed arguments and actor at execution. If state can still change concurrently, condition the update on that revision and return a fresh preview when it fails.

Complete example · `java-tool-catalog/ToolCatalog.java`

<span id="case-release-lab-inherited-tool-catalog"></span>

## Does a tool declared on a Java interface still appear?

LangChain4j 1.16.0 added discovery of @Tool methods inherited from interfaces and superclasses. Calling the implementation directly exercises Java dispatch. The model sees a generated catalogue. [langchain4j/langchain4j 1.16.0 · 2026-06-05](https://github.com/langchain4j/langchain4j/releases/tag/1.16.0)

### Compare tool names on the interface and implementation

Prepare three tiny book-lookup implementations. Put the declaration on a concrete class, a parent class and an interface respectively. Register just one implementation per run. Have a fake chat model capture its first request, then compare tool names, descriptions and parameter shapes. Expect one lookup entry in each catalogue and one invocation for the same set of arguments.

<span id="case-java-tool-version"></span>

## No live calls, one old job still waiting

Live quote traffic has moved to version two and the team is ready to retire version one. A delayed request created yesterday is still waiting. Pass both live and pending work through the same routing table.

```java
var live = List.of(2,2,2);
var delayed = List.of(1,2,3);
for (var queue : List.of(live, delayed)) {
    var counts = new TreeMap<String,Integer>();
    for (int v : queue) counts.merge(handler("quote", v), 1, Integer::sum);
    System.out.println(counts);
}
System.out.println(handler("quote", 1).equals(handler("quote", 2)));
```

**Lines 3–5 of the full output**

```text
{current=3}
{current=1, legacy=1, unsupported=1}
false
```

Only the current handler appears in live traffic. Pending work still needs the legacy handler and includes an unknown version. The final comparison confirms distinct entry points. Redirecting an old job blindly could change units, defaults or required fields.

Check retention for delayed jobs, retries and historical replay before retirement. Test migrated inputs and responses with saved old requests, and define an explicit error path for unknown versions before scheduling removal.

Complete example · `java-tool-version/ToolVersion.java`

<span id="case-java-tool-required-argument"></span>

## Following an order ID through validation

Feed five inputs into a small in-memory catalog containing only `O000123`, beginning with uppercase O. Preserve leading zeros, letter case, fullwidth digits and whitespace to see which inputs reach the lookup.

```java
var catalog = Set.of("O000123");
int calls = 0;
for (String id : List.of("O000123","O000124","o000123","O０００１２３"," O000123 ")) {
    if (!validOrder(id)) {
        System.out.println("format");
        continue;
    }
    calls++;
    System.out.println(catalog.contains(id) ? "found" : "missing");
}
System.out.println(calls);
```

**Lines 3–8 of the full output**

```text
found
missing
format
format
format
2
```

The six digits may start with zeros. The second input is well formed but absent from the catalog. The others fail the uppercase prefix, ASCII digit and whole-string requirements respectively. Only two lookups take place, leaving format feedback available immediately.

Keep IDs as strings throughout. If surrounding whitespace from pasted text is allowed, trim explicitly at entry and show the normalized value. Scope real lookups to orders visible to the current user.

Complete example · `java-tool-required-argument/ToolRequiredArgument.java` In that folder run `java "-Dfile.encoding=UTF-8" ToolRequiredArgument.java`.

<span id="case-release-lab-omitted-tool-parameters"></span>

## Who supplies an omitted tool argument?

LangChain4j 1.15.0 added defaults for tool parameters. A paginated lookup with no limit, an explicit zero and an explicit three gives you three distinct requests to inspect. [langchain4j/langchain4j 1.15.0 · 2026-05-15](https://github.com/langchain4j/langchain4j/releases/tag/1.15.0)

### A default of ten and an explicit zero

Give a read-only catalogue lookup a default page size of ten. Send the three argument objects through the tool execution path and record the value on entry to the method. Check for ten when the member is absent and three when supplied. Specify the business rule for zero separately, such as an empty page or an argument error. A JSON null deserves its own fixture and an observation from the version you run.

<span id="case-release-lab-mcp-client-supplier-context"></span>

## Which MCP client did the supplier select?

LangChain4j 1.20.1 allowed parameters on methods annotated with @McpClientSupplier. An application that selects a catalogue per tenant can now test how it obtains the client for a particular call. [langchain4j/langchain4j 1.20.1 · 2026-09-25](https://github.com/langchain4j/langchain4j/releases/tag/1.20.1)

### Give each directory a distinct marker

Create two in-memory test clients. Have each advertise a single read-only tool under a different name. Request the catalogue with contexts A, B and A again. Record the supplier argument and returned tool name each time. The third result should return to A. Try an empty context separately and assert the behaviour your application promises there. Local fake catalogues suffice for the entire exercise.

<span id="case-java-tool-cache-key"></span>

## Can two customers share a cached quote?

Tenant A displays item 17 in euros. Two shoppers share a catalog, but only one receives a member discount. Cache the first shopper's final quote and attempt a lookup for the other shopper.

```java
record Quote(String tenant, String sku, String currency, String account, int revision) {}
var saved = new Quote("A","17","EUR","member",4);
var cache = Map.of(saved, 900);
for (String user : List.of("member","guest")) {
    var key = new Quote("A","17","EUR",user,4);
    System.out.println(same("A","EUR") + " " + cache.getOrDefault(key, -1));
}
System.out.println(cache.containsKey(new Quote("A","17","EUR","member",5)));
```

**Lines 3–5 of the full output**

```text
true 900
true -1
false
```

`same("A","EUR")` takes just two arguments. Where’s the third field? In the full program `same` fixes the product ID at 17. Shop, product and currency match both times, so both rows start with `true`.

The quote on the right also checks the account and price revision. The member gets 900 cents, or 9 euros. For the guest, −1 is the program’s signal that no such quote is stored. The last line keeps the member account but changes the revision from 4 to 5. That needs a fresh quote too.

Cache shared catalog prices separately from personal adjustments. Derive account identity from the verified session and check current access on a cache hit. A matching key alone grants no permission.

Complete example · `java-tool-cache-key/ToolCacheKey.java`

<span id="case-java-tool-preview"></span>

## Two matching items and one removal

A basket contains plain tea and sweet tea. Both display as tea. The user wants to remove the second cup. Preview the change with names alone and then with distinct line IDs.

```java
var names = List.of("tea","cake","tea");
var lines = List.of("tea#1","cake#2","tea#3");
System.out.println(preview(names, "tea"));
System.out.println(preview(lines, "tea#3"));
System.out.println(preview(lines, "tea#9").equals(lines));
System.out.println(lines);
```

**Lines 3–6 of the full output**

```text
[cake, tea]
[tea#1, cake#2]
true
[tea#1, cake#2, tea#3]
```

Removal by name drops the first match and leaves cake in front. A line ID preserves the first cup. The third result shows how a missing target silently yields an unchanged preview. The final print confirms that previewing left the source intact.

Show the removed line, options and quantity. Explicitly flag a missing target. At submission compare the current basket revision with the preview revision and show a new diff if the contents changed.

Complete example · `java-tool-preview/ToolPreview.java`

## Sources

- [Java 17 · List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html)
- [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [Java 17 · ArrayList](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html)

## Reflection

A new client playing the part of an old one may helpfully fill in East for me. I’d keep a sanitized request that really did omit the warehouse. It helps tell whether West’s three units vanished on the way out or during a cache lookup.

## A question to consider

The same account gets eight for East and then eight for an empty object. In isolation the empty object gets eleven. Which two calls would you keep, and what would you record to check whether they shared a cache entry?
