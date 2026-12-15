---
title: "按节点类型筛选：Java 查询实验 NodeTest"
description: "座位都坐满了，看看每轮坐的是谁。从 (4, 5)[position() = 2][last() = 1][last() = 1][last()] 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"5\" → \"4\"。"
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `(4, 5)[position() = 2][last() = 1][last() = 1][last()]`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(4, 5)[position() = 2][last() = 1][last() = 1][last()]",
            "<e> <a/> <b/> </e>/(if(position() = 10) then (<e/>, .) else 4)"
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
  xs:integer = [5]
items = 1
  xs:integer = [4]
```

把表达式拆成“当前有哪些条目”和“下一步对每一项做什么”。筛选或展开后，位置编号可能改变；在过滤前后分别记录一次序列最容易看出变化。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/NodeTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/NodeTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [在查询中声明变量：Java 查询实验 VarDecl](/zh/blog/java-xquery-prod-vardecl/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

从 `(4, 5)[position() = 2][last() = 1][last() = 1][last()]` 得到的 `5` 属于 `xs:integer`。这组查询的每一次输出都是这个类型，最后一条的值为 `4`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `(4, 5)[position() = 2][last() = 1][last() = 1][last()]` 的结果 `5` 按文本保存，读回时怎样恢复 `xs:integer`？如果你保留了原始类型，还需要哪些转换？
