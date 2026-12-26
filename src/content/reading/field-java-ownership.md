---
category: "technology"
weight: 31
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputFilter.html"
sourceDate: "2026-12-22"
titleZh: "谁还能改这份数据，谁负责关掉资源"
descriptionZh: "跑一段 Java 看清列表复制后还有谁能改订单，再区分从文件读出的值和需要关闭的资源。"
bylineZh: "objectnotfound"
signalZh: "JEP 290 · JEP 415 · JEP 395 · JEP 431 · JEP 485 · JEP 390 · JEP 506 · JEP 421 · JEP 454"
sourceLabelZh: "对照文档 · JEP 290"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "纸夹归我管，谁也别想再往里塞一张纸。得意早了，改数量的那支笔还在别人手上。轮到我在收据上签字，我想看一眼，交接那会儿这一栏究竟写的是二还是三。"
questionZh: "订单转给后台生成收据后，顾客又改了地址。收据和发货单各该用哪个时刻的地址，谁来定下这条约定？"
titleEn: "Who can mutate the data and who closes the resource?"
descriptionEn: "Run a small Java example to see which edits survive a list copy. Then follow an order from input to handoff and resource cleanup."
bylineEn: "objectnotfound"
signalEn: "JEP 290 · JEP 415 · JEP 395 · JEP 431 · JEP 485 · JEP 390 · JEP 506 · JEP 421 · JEP 454"
sourceLabelEn: "Reference · JEP 290"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "I’ve got the clipboard. Nobody can slip in another sheet. I was feeling quite pleased with myself until I remembered who still had the pen. Before I sign the receipt, I’d like to see what was in the quantity column at handover. Two or three?"
questionEn: "An order goes to a background worker for a receipt. Then the customer changes the address. Which version belongs on the receipt and which on the shipping label, and who gets to decide?"
---
A receipt job gets a copy of an order list. At the counter someone adds a line and changes the first quantity from 2 to 3. How many lines will the job print, and how many units on the first?

In a terminal, switch to an empty directory and run `java -version`. Use JDK 17 or 21. Save the code as `Rows.java` in that directory and run `java Rows.java`. The first number counts rows in the copy. The second gives the quantity on its first row.

```java
import java.util.*;

class Rows {
    static final class Line { int quantity = 2; }
    public static void main(String[] args) {
        var input = new ArrayList<Line>();
        input.add(new Line());
        var copy = List.copyOf(input);
        input.add(new Line());
        input.get(0).quantity++;
        System.out.println(copy.size() + " " + copy.get(0).quantity);
    }
}
```

The output is `1 3`. Separate the two edits. The second `input.add` appends a row to the original list. The copy still has one row. Then `input.get(0).quantity++` finds the first item and increments its quantity. Both lists point to the same `Line`, so the receipt sees 3 too.

For a receipt that must keep the original 2, read the quantity at handover and put that value in a new record. Copying the list alone leaves the quantity open to edits.

The first section covers the receipt. The rest follows other boundaries along the order’s path. Check the JDK version for each separate example.

## What the next stage can still change

<span id="case-052-jep-395"></span>

### JEP 395 · Records

A final component can still refer to a mutable list. Construct a record, modify the caller's list, and decide whether its constructor should take a defensive copy.

For a record containing `List<String>`, create it from a mutable list and append a tag to the original. If the record must represent a snapshot, copying with `List.copyOf` in the constructor fixes this particular source of change.

In the opening program, insert `copy.add(new Line());` immediately after `var copy = List.copyOf(input);` and run it again. Expect `UnsupportedOperationException`. The copy refuses a new row, yet shows you an edited quantity. Remove the line you added to get `1 3` back.

[Oracle · JDK 17 · Record Classes](https://docs.oracle.com/en/java/javase/17/language/records.html)

<span id="case-060-jep-431"></span>

### JEP 431 · Sequenced Collections

Take a modifiable list, get its reversed view and change the original. Compare what a caller sees through that view with what it sees through a separately copied list.

Begin with A and B and obtain a reversed view, then append C to the original. The first element of the view becomes C, while an earlier independent copy still begins with B.

For a mutable list, add C at the front of its reversed view and inspect the original tail. Keep a List.copyOf snapshot for comparison.

[Oracle · JDK 21 · SequencedCollection.reversed](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html)

<span id="case-068-jep-485"></span>

### JEP 485 · Stream Gatherers

Feed five numbered items into fixed windows of two and inspect the final, shorter window. Then decide whether the next stage should keep it, pad it or wait for more data elsewhere.

For input 1, 2, 3, 4, 5, fixed windows of two produce [1, 2], [3, 4] and [5]. Send that last window through the actual writer; a writer expecting pairs may require an explicit flush rule.

Switch to sliding windows of width two. Five numbers now make four pairs. Summing all windows counts the middle values twice.

[Oracle · JDK 24 · Gatherers.windowFixed / windowSliding](https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/util/stream/Gatherers.html)

## Check the input and follow the request ID

<span id="case-031-jep-290"></span>

### JEP 290 · Filter Incoming Serialization Data

ObjectInputFilter can examine class information and limits such as depth, references and array length as reading proceeds. Try a normal saved document against the proposed limits before enabling them for old archives.

A snapshot containing a thousand small rows and another containing one deeply nested row can be almost the same size on disk. Run both fixtures through the filter and record which limit determined each result.

Two graphs can have the same depth. Add a thousand siblings to one and compare the reference count with the depth reading.

[Oracle · JDK 17 · ObjectInputFilter.checkInput](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputFilter.html)

<span id="case-057-jep-415"></span>

### JEP 415 · Context-Specific Deserialization Filters

A filter factory can select or combine filters according to context when a stream is created or its filter changes. Keep a test fixture for each origin, including an object accepted only in the internal format.

Send a valid snapshot fixture through both entry points. Keep separate assertions for the internal accept and external reject, alongside a partner document both parties agree should pass the external policy.

Use the same small fixture in import and cache reads. Record both the filter selected and its verdict to distinguish selection errors from rule errors.

[Oracle · JDK 17 · ObjectInputFilter.Config · serialFilterFactory](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputFilter.Config.html)

<span id="case-050-jep-390"></span>

### JEP 390 · Warnings for Value-Based Classes

Synchronising on instances such as boxed primitives can trigger warnings under the changes in this JEP. Give a shared counter an explicitly owned lock and compare how easy it is to describe who shares it.

Give each counter a private final Object used only for locking. Two counters initialised to the same numeric value now have an explicit and testable decision about whether they may run concurrently.

Use a private final Object as the lock and check that reads and writes take that same lock. Equal values can have distinct identities.

[Oracle · JDK 17 · Value-based Classes](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/doc-files/ValueBased.html)

<span id="case-069-jep-506"></span>

### JEP 506 · Scoped Values

A request handler can bind a trace identifier for callees to read. Their method signatures stay the same. Nest a second binding and check which identifier is visible before, during and after that inner call.

Bind `outer` at the request boundary and `inner` to the same `ScopedValue` around one nested operation. On normal return the three readings should be `outer`, `inner`, `outer`.

Throw inside a nested binding and read again after catching the exception outside it. The outer value should be visible again.

[Oracle · JDK 25 · ScopedValue.where](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/ScopedValue.html)

## Who closes the file and releases off-heap memory?

<span id="case-059-jep-421"></span>

### JEP 421 · Deprecate Finalization for Removal

A resource holder can expose close and be used in try-with-resources. Test both the normal return and an exception halfway through processing, checking that the underlying resource is released in both cases.

Inject a parser failure immediately after opening a small file. A test double that counts close calls can verify ownership immediately.

If reading and closing both fail, inspect the primary exception and getSuppressed(). Keep the close failure in the test evidence too.

[Oracle · JDK 21 · Object.finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)

<span id="case-064-jep-454"></span>

### JEP 454 · Foreign Function & Memory API

Allocate two small segments in one confined arena, close it and observe what later access reports. A native call receiving an address also needs an agreement about how long it may keep it.

Two segments allocated from one arena share a lifetime even when their lengths differ. A test that closes the arena and then attempts to read either segment makes that relationship observable directly.

A slice changes the visible range. To keep four bytes beyond the arena’s lifetime, copy them to independent storage before closing it.

[Oracle · JDK 22 · Arena.close](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/lang/foreign/Arena.html)

A copied quantity should remain readable after the input file closes. A job that still reads the file needs an agreed owner for closing it. Next, give the order a state. [Replacing a chain of Java type checks with patterns](/reading/field-java-patterns/)
