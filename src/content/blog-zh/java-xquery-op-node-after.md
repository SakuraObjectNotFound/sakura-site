---
title: "比较节点的文档后序位置：Java 查询实验 node-after"
description: "在 Java 17 中用 Saxon-HE 12.5 比较节点的文档后序位置。本例并排记录每次查询返回的条目数量和内容，跟踪 node-after 在不同输入上的结果。"
pubDate: 2026-07-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `let $node := <a> <b/> <c/> </a> return not(exactly-one($node/b[1]) >> exactly-one($node/c[1]))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $node := <a> <b/> <c/> </a> \n      \treturn not(exactly-one($node/b[1]) >> exactly-one($node/c[1]))",
            "let $node := <a> <b/> <c/> </a> \n      \treturn not(not(exactly-one($node/b[1]) >> exactly-one($node/c[1])))"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  value = [true]
items = 1
  value = [false]
```

节点有身份和文档位置。即使两个节点打印出相同的文本，也有可能是两次构造得到的不同节点。做集合或排序检查时先追踪来源。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/node-after.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/node-after.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验日时分秒时长的小于比较：Java 查询实验 dayTimeDuration-less-than](/zh/blog/java-xquery-op-daytimeduration-less-than/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
第一组返回 `["true"]`，第二组是 `["false"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `true`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
