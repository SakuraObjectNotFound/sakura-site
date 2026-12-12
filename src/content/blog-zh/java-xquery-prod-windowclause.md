---
title: "为连续记录划分窗口：Java 查询实验 WindowClause"
description: "在 Java 17 中用 Saxon-HE 12.5 为连续记录划分窗口。本例并排记录每次查询返回的条目数量和内容，跟踪 WindowClause 在不同输入上的结果。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `for sliding window $w in (1, 2, 3, 4) start at $s when fn:true() end at $e when $e - $s eq 1 return $w`。

运行下面的程序，先找输出中以 `items` 开头的行。2 条查询依次返回 7、6 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "for sliding window $w in (1, 2, 3, 4) \n      start at $s when fn:true()\n      end at $e when $e - $s eq 1\n      return $w",
            "for sliding window $w in (1, 2, 3, 4) \n      start at $s when fn:true()\n      only end at $e when $e - $s eq 1\n      return $w"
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
items = 7
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [2]
  xs:integer = [3]
  xs:integer = [3]
  xs:integer = [4]
  xs:integer = [4]
items = 6
  xs:integer = [1]
  xs:integer = [2]
  xs:integer = [2]
  xs:integer = [3]
  xs:integer = [3]
  xs:integer = [4]
```

把表达式拆成“当前有哪些条目”和“下一步对每一项做什么”。筛选或展开后，位置编号可能改变；在过滤前后分别记录一次序列最容易看出变化。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/WindowClause.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/WindowClause.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按路径步骤取值：Java 查询实验 StepExpr](/zh/blog/java-xquery-prod-stepexpr/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我把 `for sliding window $w in (1, 2, 3, 4) start at $s when fn:true() end at $e when $e - $s eq 1 return $w` 交给只读首项的调用方，能留下的就只有 `1`。本次查询共返回 7 项，最后一项是 `4`。只断言第一项，少返回 6 项也可能通过。

## 思考

回到 `for sliding window $w in (1, 2, 3, 4) start at $s when fn:true() end at $e when $e - $s eq 1 return $w` 所在的这组查询。怎样为第 1 组的 7 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
