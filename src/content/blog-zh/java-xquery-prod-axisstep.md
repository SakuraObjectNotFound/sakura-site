---
title: "沿 XML 树选择节点：Java 查询实验 AxisStep"
description: "几轮点名人数没变，细看结果才有意思。从 count(<a><b/><b/></a>/b[1]/preceding-sibling::b) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:integer → xs:boolean。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `count(<a><b/><b/></a>/b[1]/preceding-sibling::b)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "count(<a><b/><b/></a>/b[1]/preceding-sibling::b)",
            "count(<a><b/><b/></a>/b[2]/preceding-sibling::b)",
            "empty(<e attr=\"\"/>/descendant-or-self::node())"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                var type = item instanceof net.sf.saxon.s9api.XdmAtomicValue atom
                        ? "xs:" + atom.getTypeName().getLocalName()
                        : item.getClass().getSimpleName();
                System.out.println("  " + type + " = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  xs:integer = [0]
items = 1
  xs:integer = [1]
items = 1
  xs:boolean = [false]
```

把表达式拆成“当前有哪些条目”和“下一步对每一项做什么”。筛选或展开后，位置编号可能改变；在过滤前后分别记录一次序列最容易看出变化。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/AxisStep.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [沿 XML 树选择节点：Java 查询实验 AxisStep.preceding](/zh/blog/java-xquery-prod-axisstep-preceding/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`count(<a><b/><b/></a>/b[1]/preceding-sibling::b)` 和第 3 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `empty(<e attr=""/>/descendant-or-self::node())` 给出的 `xs:boolean`？
