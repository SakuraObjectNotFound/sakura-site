---
title: "沿 XML 树选择节点：Java 查询实验 AxisStep.following-sibling"
description: "表格里都像空白，先让 Saxon 数数再说。从 1, <root> <child/> </root>/following-sibling::node(), 1 开始，Saxon-HE 12.5 在 Java 17 上依次返回 2、1、0 项。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `1, <root> <child/> </root>/following-sibling::node(), 1`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 2、1、0 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "1, <root> <child/> </root>/following-sibling::node(), 1",
            "count(<root> <child/> </root>/following-sibling::node())",
            "<foo a='1' b='2' c='3'> <bar>4</bar> <bar>5</bar> <bar>6</bar> </foo>/@a/following-sibling::node()"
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
items = 2
  xs:integer = [1]
  xs:integer = [1]
items = 1
  xs:integer = [0]
items = 0
```

把表达式拆成“当前有哪些条目”和“下一步对每一项做什么”。筛选或展开后，位置编号可能改变；在过滤前后分别记录一次序列最容易看出变化。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/AxisStep.following-sibling.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/AxisStep.following-sibling.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检查数组类型：Java 查询实验 ArrayTest](/zh/blog/java-xquery-prod-arraytest/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`<foo a='1' b='2' c='3'> <bar>4</bar> <bar>5</bar> <bar>6</bar> </foo>/@a/following-sibling::node()` 的结果是空序列。这里的 `items = 0` 很关键。即使一项的值为空字符串，Java 也会进一次循环，这条查询却一次也不进。

## 思考

回到 `1, <root> <child/> </root>/following-sibling::node(), 1` 所在的这组查询。第 3 条查询若改为返回 `("")`，`count` 和 `exists` 各会给出什么结果？调用方能保留这两种空值的区别吗？
