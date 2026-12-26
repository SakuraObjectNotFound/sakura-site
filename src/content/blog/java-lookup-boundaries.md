---
title: "Tracing a wrong price tier from URL to lookup table"
description: "Follow a product key and quantity from raw path and form input to an ordered price table."
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
summaryZh: "沿原始路径、表单参数和有序价格表查出商品或数量被读错的一步。"
---

Use product A+B and tiers starting at 1, 10 and 50 units. Query 9, 10 and 11 units with the code in a path segment and in a form. Three misses suggest a lost plus sign. A wrong price only at ten points to inclusion of the lower bound.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). Open `java-workshop-binary-search`, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

<span id="case-java-workshop-binary-search"></span>

## Which duplicate does a cursor skip?

A cursor stops at timestamp 5. If the next page starts one slot after a search hit, which page owns the other fives? I wrote a lower-bound search and ran it beside the library call.

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"1","4","9"}) {
            System.out.println(Arrays.binarySearch(new int[]{2,5,8},Integer.parseInt(s)));
        }

        int[] a = {2, 5, 5, 5, 8};
        for (int key : new int[]{4, 5, 9}) {
            int lo = 0, hi = a.length;
            while (lo < hi) {
                int m = lo + (hi - lo) / 2;
                if (a[m] < key) lo = m + 1;
                else hi = m;
            }
            System.out.println(key + " " + java.util.Arrays.binarySearch(a,key) + " " + lo);
        }
    }
}
```

```text
-1
-2
-4
4 -2 1
5 2 1
9 -6 5
```

The middle row reports index two on this run. Any matching index satisfies the library contract. My loop maintains two discarded regions. Every value on the left is smaller than the key, and every value on the right is at least the key. Where the regions meet, the first five begins.

Change the comparison to include equality and the boundary moves to index four. Subtraction counts three copies. For pages that split a second I add a record ID to the sort order and carry both values in the cursor.

Complete example · `java-workshop-binary-search/Demo.java`

<span id="case-java-workshop-tree-floor"></span>

## The nearest rule may already have expired

Rule A starts at minute two and expires at five. Rule B starts at seven. I deliberately left a gap to see whether a nearest-entry lookup would quietly extend A.

```java
record Rule(String name, int end) {}
var rules = new TreeMap<Integer, Rule>();
rules.put(2, new Rule("A", 5));
rules.put(7, new Rule("B", 10));
for (int t : new int[]{1, 2, 4, 5, 6, 7, 10}) {
    var e = rules.floorEntry(t);
    String value = e != null && t < e.getValue().end()
        ? e.getValue().name() : "gap";
    System.out.println(t + " " + value);
}
```

**Output**

```text
1 gap
2 A
4 A
5 gap
6 gap
7 B
10 gap
```

The lookup guarantees only that the start is no later than the request. At five it still finds A, but the strict end check fails. At seven B becomes eligible immediately because its start is inclusive.

This assumes disjoint intervals. Extend A to twelve and let B end at ten. At eleven A might resume, but inspecting one predecessor misses it. Reject overlaps on input or define how temporary overrides expire.

Complete example · `java-workshop-tree-floor/Demo.java`

<span id="case-java-workshop-path-normal"></span>

## Which directory owns a relative path?

A manifest in book/pages lists an image as ../img/a.png. Normalizing the entry repeatedly cannot tell an indexer where that manifest lives. I put the same entry in two different directories.

```java
Path ref = Path.of("../img/a.png");
for (String dir : new String[]{"book/pages", "notes/pages"}) {
    Path base = Path.of(dir);
    Path target = base.resolve(ref).normalize();
    System.out.println(target.toString().replace('\\', '/'));
    System.out.println(base.relativize(target).equals(ref));
}
```

**Output**

```text
book/img/a.png
true
notes/img/a.png
true
```

Both relative round trips succeed but lead to different targets. Deduplicating by the literal entry would discard an image. I resolve against the containing directory first, then compare the normalized project paths.

No file was opened. That makes the test useful before a build creates its assets, while existence and physical identity still require checks against the actual filesystem.

Complete example · `java-workshop-path-normal/Demo.java`

<span id="case-java-workshop-uri-raw"></span>

## Two apparently identical paths disagree

An album uses a slash within one logical image name. Another image lives under an actual subdirectory. A log containing only decoded paths makes the requests look like duplicates.

```java
for (String s : new String[]{"/x%2Fy", "/x/y", "/x%252Fy"}) {
    var u = URI.create(s);
    int segments = u.getRawPath().substring(1).split("/", -1).length;
    System.out.println(segments + " " + u.getRawPath() + " " + u.getPath());
}
```

**Output**

```text
1 /x%2Fy /x/y
2 /x/y /x/y
1 /x%252Fy /x%2Fy
```

The first two decoded labels match while their segment counts differ. In the third row the percent sign is itself encoded. After one pass the visible %2F belongs to the data. Repeated decoding would collapse all three cases.

I split the raw path before interpreting each segment. For integration testing I follow these three values from a client to a test service, checking where a proxy or framework first changes their representation.

Complete example · `java-workshop-uri-raw/Demo.java`

<span id="case-java-workshop-url-form"></span>

## A search for C++ loses its plus signs

I entered C++ & Java in a search box. To locate where characters disappear, I sent the value through one form encoding and two decodings, then made spaces visible as underscores.

```java
var utf8 = StandardCharsets.UTF_8;
String wire = URLEncoder.encode("C++ & Java", utf8);
String once = URLDecoder.decode(wire, utf8);
String twice = URLDecoder.decode(once, utf8);
System.out.println(wire);
System.out.println(once.replace(' ', '_'));
System.out.println(twice.replace(' ', '_'));
```

**Output**

```text
C%2B%2B+%26+Java
C++_&_Java
C___&_Java
```

Each literal plus travels as %2B and actual spaces use plus signs. The first decode restores the search term. The second interprets its restored plus signs as form spaces, leaving three consecutive blanks after C.

There is a second trap. Decoding a whole query before splitting on ampersands can turn the embedded ampersand into an extra parameter. I assert a single parameter and an exact round trip of its value.

Complete example · `java-workshop-url-form/Demo.java`

## Sources

- [Java SE 17 · Arrays](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [Java SE 17 · TreeSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html)
- [Java SE 17 · Path](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Path.html)
- [Java SE 17 · URI](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URI.html)
- [Java SE 17 · URLDecoder](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URLDecoder.html)

## Reflection

The plus sign in A+B and the word “from” in “discounts from ten units” are both easy to skim past. I’d log the received code beside the lower bound of the chosen tier. One glance tells me whether to hunt for a missing plus or count the tenth item.

## A question to consider

Try a different price list that shows only the discount for ten units or more. You want nine. What should the page show so you don’t mistake the discount for your own unit price?
