---
title: "为序列定义排序：Java 查询实验 OrderByClause"
description: "从 for $i in (1, 3, 2) order by $i return ($i, 2) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 6、3、3 项。只拿第一项就走，哪一轮会落下东西？"
pubDate: 2026-02-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `for $i in (1, 3, 2) order by $i return ($i, 2)`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 6、3、3 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for $i in (1, 3, 2) order by $i return ($i, 2)",
            "for $i in (1, 3, 2) order by $i return $i",
            "for $a in (3, 2, 1), $b in (6) stable order by $b return $a"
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
items = 6
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [2]
  xs:integer = [2]
  xs:integer = [3]
  xs:integer = [2]
items = 3
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [3]
items = 3
  xs:integer = [3]
  xs:integer = [2]
  xs:integer = [1]
```

把表达式拆成“当前有哪些条目”和“下一步对每一项做什么”。筛选或展开后，位置编号可能改变；在过滤前后分别记录一次序列最容易看出变化。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/OrderByClause.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/OrderByClause.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [对两个序列做一般比较：Java 查询实验 GeneralComp.lt](/zh/blog/java-xquery-prod-generalcomp-lt/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我把 `for $i in (1, 3, 2) order by $i return ($i, 2)` 交给只读首项的调用方，能留下的就只有 `1`。本次查询共返回 6 项，最后一项是 `2`。只断言第一项，少返回 5 项也可能通过。

## 思考

回到 `for $i in (1, 3, 2) order by $i return ($i, 2)` 所在的这组查询。怎样为第 1 组的 6 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
