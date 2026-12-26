---
title: "给 RAG 导入加两道检查，一页太长和整本太长分别处理"
description: "把 LangChain4j 三个维护分支的解析更新合在一起，用 Reader 逐块计数，定位触发上限的页码，再验证整本回滚。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","LangChain4j","RAG"]
featured: false
draft: false
---

导入任务在第二页失败。重试前查一下索引，第一页已经能搜到。下一次搜索把半本手册当成完整资料送给了问答助手。文件到底在哪一步才算导入完成？

LangChain4j 在 [1.11.14](https://github.com/langchain4j/langchain4j/releases/tag/1.11.14)、[1.19.7](https://github.com/langchain4j/langchain4j/releases/tag/1.19.7) 和 [1.24.1](https://github.com/langchain4j/langchain4j/releases/tag/1.24.1) 的发行记录里都提到限制 Tika 和 PDFBox 提取的文本量，PDFBox 还有超长单页的提前失败处理。同一类维护工作，可以合成一套验收用例。

## 把上限缩到可以用手指数

把文件保存为 `PageBudget.java`，用 Java 17 运行。练习规定每页最多 6 个 Java `char`，整本最多 10 个。这里用内存里的字符串模拟提取结果，数字和计量方式都由练习定义。实际解析器的设置以所用版本为准。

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

第一本两页各占 6 和 4 个单位，单页和整本的上限都碰到了，正好能存。接下来看屏幕上五行字。

| 打印顺序 | 这时索引里有什么 |
| --- | --- |
| `stored 2` | 第一本的两页 |
| `page 2`，随后 `stored 2` | 第二本的第 2 页有 7 个单位。索引里仍只有第一本 |
| `total 2`，随后 `stored 2` | 第三本每页都合规，合计却有 11 个单位。索引里也只有第一本 |

报错里的 2 是页码。`stored` 后的 2 是索引当前的总页数。后两本的第一页都读过，却只进了各自的暂存列表 `staged`，没走到最后那句 `index.addAll(staged)`。

## 在分块处再试一次

把缓冲区从 3 改成 1 和 8，各跑一遍。错误类别和已存数量应该相同。再把第一份文档的 `abcd` 换成四个 `😀`。它们占 8 个 UTF-16 代码单元，既超过单页上限 6，又超过整本剩余的 4。缓冲区大小为 3 时，第二页读到第 6 个单元就会报 `total 2`。改成 8 时，一次读完，先执行的单页检查会报 `page 2`。两种情况都应拒收，三次 `stored` 都变成 0。若业务要求报错原因也必须稳定，应按第一个越界位置判定，另行规定同时越界时的优先级。

真实文件应尽早在解析器层设置资源限制。这个程序拿到的是已经提取的文本，适合检查下游逻辑。大文档可以用导入批次暂存分块，检索只指向已完成的版本。待整本写入成功后切换版本，失败时清理暂存批次。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `PageBudget.java`

## 读后有感

假设一页“苹果”，一页“橘子”。把苹果换成梨，再问程序存了几页，还是两页。难怪那三行日志整齐得叫人放心，连我刚刚把苹果吃了都瞧不出来。

## 思考

旧手册十页，新版导到第九页就失败了。读者还能搜到旧版第十页，编辑松了口气。整本成功才能发布，拿新版第一页上刚加的那句独有的话再搜一次，能替编辑查出什么？
