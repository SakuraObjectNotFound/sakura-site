---
title: "Two limits for a Java document importer, one for a page and one for the book"
description: "Reproduce two parser limits with a Java Reader. Locate the offending page and check that rejected documents leave the index unchanged."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","LangChain4j","RAG"]
featured: false
draft: false
summaryZh: "把 LangChain4j 三个维护分支的解析更新合在一起，用 Reader 逐块计数，定位触发上限的页码，再验证整本回滚。"
---

An import fails on page two. Before retrying, you look in the index and find page one already available to the question-answering system. At what point should a document become searchable?

LangChain4j’s [1.11.14](https://github.com/langchain4j/langchain4j/releases/tag/1.11.14), [1.19.7](https://github.com/langchain4j/langchain4j/releases/tag/1.19.7) and [1.24.1](https://github.com/langchain4j/langchain4j/releases/tag/1.24.1) releases describe limits on text extracted by Tika and PDFBox, including early failure on oversized PDFBox pages. One acceptance fixture can exercise the shared concern across the three maintenance branches.

## Make the numbers small enough to count

Save `PageBudget.java` and run it on Java 17. The exercise allows six Java `char` units per page and ten per document. Strings stand in for extracted pages. The units and thresholds belong to this exercise. Check the configuration of your parser version separately.

```java
import java.io.*;
import java.util.*;

public class PageBudget {
    static void load(List<String> pages, List<String> index) throws IOException {
        var staged = new ArrayList<String>();
        char[] buf = new char[3];
        int total = 0;
        for (String page : pages) {
            int used = 0, number = staged.size() + 1;
            try (Reader in = new StringReader(page)) {
                for (int n; (n = in.read(buf)) != -1; ) {
                    if (n > 6 - used) throw new IOException("page " + number);
                    if (n > 10 - total) throw new IOException("total " + number);
                    used += n;
                    total += n;
                }
            }
            staged.add(page);
        }
        index.addAll(staged);
    }

    public static void main(String[] args) throws IOException {
        var index = new ArrayList<String>();
        for (var pages : List.of(List.of("123456", "abcd"),
                                 List.of("A", "1234567"),
                                 List.of("123456", "abcde"))) {
            try { load(pages, index); }
            catch (IOException e) { System.out.println(e.getMessage()); }
            System.out.println("stored " + index.size());
        }
    }
}
```

The two pages in the first document use six and four units. The first page exactly fills its allowance, and the two pages together exactly fill the document allowance. Follow the five lines of output in order.

| Output in order | Contents of the index |
| --- | --- |
| `stored 2` | Both pages of the first document |
| `page 2`, then `stored 2` | Page two of the second document has seven units. Only the first document is in the index. |
| `total 2`, then `stored 2` | Both pages of the third document fit individually but add up to eleven units. The index still holds just the first document. |

The 2 in an error is a page number. The 2 after `stored` is the total page count in the index. The first page of each failed import made it into its own `staged` list. Neither import reached `index.addAll(staged)`.

## Move the buffer boundary

Change the buffer size from three to one, then eight. The error categories and stored counts should stay the same. Next, replace `abcd` in the first document with four copies of `😀`. Those eight UTF-16 code units exceed both the six-unit page limit and the four units left in the document budget. With a three-unit buffer, the second read of page two trips `total 2`. With an eight-unit buffer, both budgets fail on one read and the first check reports `page 2`. Both runs reject the document and print `stored 0` three times. For a stable error label, compare the positions of the first violations and specify how to break ties.

Apply resource limits early in a real parser. Our program receives extracted text and checks downstream behaviour. For large imports, stage chunks under a batch identifier. Keep searches pointed at the completed version until the new batch is ready. Clean up a failed batch separately.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `PageBudget.java`

## Reflection

One page about apples, another about oranges. Swap the apples for pears and ask the program how many pages it kept. Still two. So much for those three reassuring lines in the log. I could eat the apples and nobody would know.

## A question to consider

The new manual fails on page nine. The editor is relieved that readers can still find page ten of the old one. Only complete editions may go live. Search for a phrase introduced on page one of the new edition. What could that second search uncover?
