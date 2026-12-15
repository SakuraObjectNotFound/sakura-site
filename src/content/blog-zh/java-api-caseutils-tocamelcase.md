---
title: "从分词字段生成驼峰名称（CaseUtils.toCamelCase）"
description: "给这位工具类同事做个两分钟面试。用 Apache Commons Text 1.13.0 试一次，CaseUtils.toCamelCase(\"tocamelcase\", true) 得到 Tocamelcase，CaseUtils.toCamelCase(\"tocamelcase\", false) 得到 tocamelcase。"
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`CaseUtils.toCamelCase("tocamelcase", true)` 得到 `Tocamelcase`，而 `CaseUtils.toCamelCase("tocamelcase", false)` 得到 `tocamelcase`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 CaseUtils.toCamelCase
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.CaseUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(CaseUtils.toCamelCase("tocamelcase", true));
        show(CaseUtils.toCamelCase("tocamelcase", false));
        show(CaseUtils.toCamelCase("TO CAMEL CASE", true, null));
        show(CaseUtils.toCamelCase("tocamelcasex", true));
    }
}
```

## 逐行核对返回值

```text
[Tocamelcase]
[tocamelcase]
[ToCamelCase]
[Tocamelcasex]
```

最后一行是本站追加的对照。原调用 `CaseUtils.toCamelCase("tocamelcase", true)` 改为 `CaseUtils.toCamelCase("tocamelcasex", true)` 后，返回 `Tocamelcasex`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · CaseUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/CaseUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`CaseUtils.toCamelCase("tocamelcase", false)` 返回 `"tocamelcase"`，长度为 11。再看 `CaseUtils.toCamelCase("", false)`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `CaseUtils.toCamelCase` 用在自己的数据里，哪一种输入必须与 `Tocamelcase` 对应的情况分开处理？
