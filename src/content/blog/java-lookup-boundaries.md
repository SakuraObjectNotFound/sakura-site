---
title: "Tracing a wrong price tier from URL to lookup table"
description: "Follow a product key and quantity from raw path and form input to an ordered price table."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
summaryZh: "沿原始路径、表单参数和有序价格表查出商品或数量被读错的一步。"
---
One shopper can’t find the product. Another gets no discount after ordering ten units. Give both lookups the same test case, product code `A+B` and price tiers starting at 1, 10 and 50 units.

Leave prices out of the first test. Send `/items/A+B` with the code in the path. Then submit a form. A literal plus travels as `%2B` here, so the field reads `code=A%2BB`. In both tests look for three characters at the application, A, plus and B. Decode the form value twice and the second pass reads the restored plus as a space, leaving `A B`. We’ll trace both plus signs in the search term `C++` using Java. Path segments have their own decoding rules.

Once both routes deliver `A+B`, try quantities 9, 10 and 11. For each order pick the largest tier start no greater than the quantity. Expect 1, 10 and 10. A trace of 1, 1 and 10 points to a comparison that might skip equality. The configuration exercise later uses the same idea to find the most recent record at or before a given time, then checks whether it is still valid.

[Download the Java 17 labs](/downloads/sakura-java-labs-20261215.zip). For the plus sign open `java-workshop-url-form`. For pagination open `java-workshop-binary-search`. In either directory, run `java Demo.java` and compare the result with `expected.txt`. Each section names its file. The full program supplies the setup for excerpts.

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

**Lines 4–6 of the full output**

```text
C%2B%2B+%26+Java
C++_&_Java
C___&_Java
```

Each literal plus travels as %2B and actual spaces use plus signs. The first decode restores the search term. The second interprets its restored plus signs as form spaces, leaving three consecutive blanks after C.

There is a second trap. Decoding a whole query before splitting on ampersands can turn the embedded ampersand into an extra parameter. I assert a single parameter and an exact round trip of its value.

Complete example · `java-workshop-url-form/Demo.java`

<span id="case-java-workshop-uri-raw"></span>

## Two apparently identical paths disagree

One image has the display name `x/y`, carried in a single path segment. Elsewhere an album called `x` holds an image called `y`, which takes two segments. A log of decoded paths shows `/x/y` for both.

```java
for (String s : new String[]{"/x%2Fy", "/x/y", "/x%252Fy"}) {
    var u = URI.create(s);
    int segments = u.getRawPath().substring(1).split("/", -1).length;
    System.out.println(segments + " " + u.getRawPath() + " " + u.getPath());
}
```

**Lines 4–6 of the full output**

```text
1 /x%2Fy /x/y
2 /x/y /x/y
1 /x%252Fy /x%2Fy
```

The first two decoded labels match while their segment counts differ. In the third row the percent sign is itself encoded. After one pass the visible %2F belongs to the data. Repeated decoding would collapse all three cases.

I split the raw path before interpreting each segment. For integration testing I follow these three values from a client to a test service, checking where a proxy or framework first changes their representation.

Complete example · `java-workshop-uri-raw/Demo.java`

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

**Lines 4–10 of the full output**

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

The first three lines look for 1, 4 and 9 in `[2,5,8]`. All three miss. `binarySearch` uses a negative result to encode the insertion point. Negate `-2` and subtract one to get index 1, right between 2 and 5 for inserting 4. Indexing starts at zero.

Now switch to the array with three fives and find the line `5 2 1`. Searching for 5, the library happened to find the one at index 2. Any match will do. The 1 on the right is the first matching index. Our loop keeps narrowing to the left even on a match, until everything to the left is smaller than 5.

Change the comparison to include equality and the boundary moves to index four. Subtraction counts three copies. For pages that split a second I add a record ID to the sort order and carry both values in the cursor.

Complete example · `java-workshop-binary-search/Demo.java`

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

**Lines 4–7 of the full output**

```text
book/img/a.png
true
notes/img/a.png
true
```

Both relative round trips succeed but lead to different targets. Deduplicating by the literal entry would discard an image. I resolve against the containing directory first, then compare the normalized project paths.

No file was opened. That makes the test useful before a build creates its assets, while existence and physical identity still require checks against the actual filesystem.

Complete example · `java-workshop-path-normal/Demo.java`

## Sources

- [Java SE 17 · Arrays](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html)
- [Java SE 17 · TreeSet](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html)
- [Java SE 17 · Path](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/file/Path.html)
- [Java SE 17 · URI](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URI.html)
- [Java SE 17 · URLDecoder](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/URLDecoder.html)

## Reflection

No discount at ten? I’d put one more in the basket. If the discount comes straight back at eleven, the plus sign in the product code can take a break. I have a few questions for a missing equals sign.

## A question to consider

Three orders for 49, 50 and 51 units all have the correct product code. The selected tiers start at 10, 10 and 50 respectively. Which order got the wrong tier? Which operator belongs in “tier start □ quantity ordered”? How do you choose among the tiers that pass?
